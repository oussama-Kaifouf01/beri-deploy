import { NextResponse } from "next/server";

const allowedKinds = new Set(["estimate", "booking"]);

function isNonEmptyString(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Le formulaire est invalide." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Le formulaire est invalide." }, { status: 400 });
  }
  const formData = payload as Record<string, unknown>;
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
