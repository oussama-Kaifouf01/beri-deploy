import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { contactError, maxProperties, propertyError, type Contact, type Property } from "@/lib/estimate";

const allowedKinds = new Set(["estimate", "booking"]);
const attempts = new Map<string, { count: number; expires: number }>();
const submitted = new Map<string, { expires: number; result: Promise<number> }>();

function reserveAttempt(request: Request) {
  const now = Date.now();
  for (const [key, entry] of attempts) if (entry.expires <= now) attempts.delete(key);
  const remote = request.headers.get("x-real-ip") ?? "local";
  const bucket = attempts.get(remote) ?? { count: 0, expires: now + 600_000 };
  if (bucket.count >= 8 || attempts.size >= 5000) {
    return NextResponse.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429, headers: { "Retry-After": "600" } });
  }
  bucket.count++;
  attempts.set(remote, bucket);
}

async function readLead(request: Request) {
  const reader = request.body?.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let body = "";
  let size = 0;
  if (!reader) return { size, body };
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 8192) {
        await reader.cancel();
        return { size, body: "" };
      }
      body += decoder.decode(value, { stream: true });
    }
    return { size, body: body + decoder.decode() };
  } finally {
    reader.releaseLock();
  }
}

function estimateData(form: Record<string, unknown>) {
  const { firstName, lastName, email, phone, properties, website } = form;
  if (website !== "" || ![firstName, lastName, email, phone].every((field) => typeof field === "string")) return null;
  const contact = { firstName, lastName, email, phone } as Contact;
  if (contactError(contact) || !Array.isArray(properties) || properties.length < 1 || properties.length > maxProperties) return null;
  const cleaned: Property[] = [];
  for (const property of properties) {
    if (!property || typeof property !== "object") return null;
    const { postalCode, area, type, standing } = property;
    if (![postalCode, area, type, standing].every((field) => typeof field === "string")) return null;
    const entry = { postalCode, area, type, standing };
    if (propertyError(entry)) return null;
    cleaned.push(entry);
  }
  return {
    kind: "estimate",
    name: `${contact.firstName.trim()} ${contact.lastName.trim()}`,
    firstName: contact.firstName.trim(),
    lastName: contact.lastName.trim(),
    email: contact.email.trim().toLowerCase(),
    phone: contact.phone.replace(/[ ().-]/g, ""),
    city: cleaned[0].postalCode,
    propertyType: cleaned[0].type,
    area: Number(cleaned[0].area),
    properties: cleaned,
    consent: true,
  };
}

async function storeEstimate(form: Record<string, unknown>, request: Request) {
  const lead = estimateData(form);
  if (!lead) return NextResponse.json({ error: "Vérifiez les coordonnées et les informations de chaque logement." }, { status: 400 });
  const cmsUrl = process.env.STRAPI_API_URL;
  const token = process.env.STRAPI_API_TOKEN;
  const unavailable = "Le formulaire est momentanément indisponible. Appelez-nous au 06 60 20 60 89.";
  if (!cmsUrl || !token) return NextResponse.json({ error: unavailable }, { status: 503 });

  const now = Date.now();
  for (const [key, entry] of submitted) if (entry.expires <= now) submitted.delete(key);
  const fingerprint = createHash("sha256").update(JSON.stringify(lead)).digest("hex");
  let submission = submitted.get(fingerprint);
  if (!submission) {
    if (submitted.size >= 5000) return NextResponse.json({ error: unavailable }, { status: 503 });
    const limit = reserveAttempt(request);
    if (limit) return limit;
    const result = fetch(`${cmsUrl.replace(/\/$/, "")}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ data: lead }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    }).then((response) => response.ok ? 201 : 502, () => 503);
    submission = { expires: now + 600_000, result };
    submitted.set(fingerprint, submission);
  }
  const status = await submission.result;
  if (status === 201) return NextResponse.json({ success: true }, { status });
  if (submitted.get(fingerprint) === submission) submitted.delete(fingerprint);
  return NextResponse.json({ error: unavailable }, { status });
}

function isNonEmptyString(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    const origin = request.headers.get("origin");
    if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && new URL(origin).host !== request.headers.get("host"))) {
      return NextResponse.json({ error: "Origine de la demande invalide." }, { status: 403 });
    }
    const { body, size } = await readLead(request);
    if (size > 8192) return NextResponse.json({ error: "Demande trop volumineuse." }, { status: 413 });
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Le formulaire est invalide." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Le formulaire est invalide." }, { status: 400 });
  }
  const formData = payload as Record<string, unknown>;
  if (formData.kind === "estimate" && "properties" in formData) return storeEstimate(formData, request);
  const { kind, name, email, phone, city, consent } = formData;
  if (
    typeof kind !== "string" ||
    !allowedKinds.has(kind) ||
    !isNonEmptyString(name, 120) ||
    !isNonEmptyString(email, 254) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !isNonEmptyString(phone, 32) ||
    !isNonEmptyString(city, 120) ||
    consent !== true
  ) {
    return NextResponse.json({ error: "Vérifiez les champs obligatoires et votre accord de contact." }, { status: 400 });
  }

  if (kind === "estimate" && (
    !isNonEmptyString(formData.propertyType, 80) ||
    !isNonEmptyString(formData.rooms, 40) ||
    !Number.isInteger(Number(formData.area)) ||
    Number(formData.area) < 1 ||
    Number(formData.area) > 2000
  )) {
    return NextResponse.json({ error: "Les informations du logement sont incomplètes ou invalides." }, { status: 400 });
  }

  if (kind === "booking" && (
    !isNonEmptyString(formData.preferredDate, 10) ||
    !isNonEmptyString(formData.preferredTime, 10)
  )) {
    return NextResponse.json({ error: "Choisissez une date et un horaire pour votre appel." }, { status: 400 });
  }

  const cmsUrl = process.env.STRAPI_API_URL;
  const token = process.env.STRAPI_API_TOKEN;
  if (!cmsUrl || !token) {
    return NextResponse.json({ error: "Le formulaire est momentanément indisponible. Appelez-nous au 06 60 20 60 89." }, { status: 503 });
  }
  const limit = reserveAttempt(request);
  if (limit) return limit;

  const lead = {
    kind,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    city: city.trim(),
    consent,
    propertyType: kind === "estimate" ? formData.propertyType : null,
    rooms: kind === "estimate" ? formData.rooms : null,
    area: kind === "estimate" ? Number(formData.area) : null,
    preferredDate: kind === "booking" ? formData.preferredDate : null,
    preferredTime: kind === "booking" ? formData.preferredTime : null,
    message: typeof formData.message === "string" ? formData.message.slice(0, 2000) : "",
  };
  try {
    const response = await fetch(`${cmsUrl.replace(/\/$/, "")}/api/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data: lead }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });

    if (!response.ok) {
      console.error("Strapi rejected a lead submission.", { status: response.status });
      return NextResponse.json({ error: "Votre demande n’a pas pu être transmise. Réessayez ou appelez-nous." }, { status: 502 });
    }
  } catch (error) {
    console.error("Unable to reach Strapi for lead submission.", error);
    return NextResponse.json({ error: "Le formulaire est momentanément indisponible. Appelez-nous au 06 60 20 60 89." }, { status: 503 });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
