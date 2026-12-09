"use client";

import Link from "next/link";
import { PropertySelect } from "@/components/property-select";
import { useRef, useState, type FormEvent } from "react";
import { contactError, maxProperties, propertyError, propertyTypes, standings, type Contact, type Property } from "@/lib/estimate";

const emptyProperty: Property = { postalCode: "", area: "", type: "", standing: "" };
const contactFields = [
  ["lastName", "Nom", "family-name", "text"],
  ["firstName", "Prénom", "given-name", "text"],
  ["email", "Adresse e-mail", "email", "email"],
  ["phone", "Numéro de téléphone", "tel", "tel"],
] as const;

export function EstimateForm() {
  const [properties, setProperties] = useState([{ ...emptyProperty, id: 1 }]);
  const [contact, setContact] = useState<Contact>({ lastName: "", firstName: "", email: "", phone: "" });
  const [step, setStep] = useState(1);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const nextId = useRef(2);
  const busy = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  function goTo(nextStep: number) {
    setError("");
    setStep(nextStep);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function update(id: number, key: keyof Property, value: string) {
    setProperties((previous) => previous.map((property) => property.id === id ? { ...property, [key]: value } : property));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || step === 3) return;
    if (step === 1) {
      const invalidIndex = properties.findIndex(propertyError);
      if (invalidIndex !== -1) {
        setError(`Logement ${invalidIndex + 1} : ${propertyError(properties[invalidIndex])}`);
        return;
      }
      goTo(2);
      return;
    }
    const validation = contactError(contact);
    if (validation) {
      setError(validation);
      return;
    }
    const website = new FormData(event.currentTarget).get("website");
    busy.current = true;
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "estimate", ...contact, properties, website }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.error || "Votre demande n’a pas pu être envoyée.");
      goTo(3);
    } catch (failure) {
      setError(failure instanceof Error && failure.message !== "Failed to fetch" && failure.name !== "SyntaxError"
        ? failure.message : "L’envoi a échoué. Réessayez ou appelez-nous.");
      busy.current = false;
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="estimate-flow">
      <p className="eyebrow">Étape {step} sur 3</p>
      <h2 ref={heading} tabIndex={-1}>{["Votre logement", "Vos coordonnées", "Votre demande a bien été reçue"][step - 1]}</h2>
      {step === 3 ? <p>Merci ! Nous vous recontacterons au sujet de votre estimation personnalisée.</p> : (
        <form key={step} className="lead-form" noValidate onSubmit={submit} aria-busy={sending}>
          {step === 1 ? <>
            {properties.map((property, index) => (
              <fieldset className="form-grid property-fields" key={property.id}>
                <legend>Logement {index + 1}</legend>
                <label>Code postal<input inputMode="numeric" autoComplete="postal-code" maxLength={5} required value={property.postalCode} onChange={(event) => update(property.id, "postalCode", event.target.value)} /></label>
                <label>Surface (m²)<input type="number" min={1} max={2000} required value={property.area} onChange={(event) => update(property.id, "area", event.target.value)} /></label>
                <PropertySelect label="Type de logement" value={property.type} options={propertyTypes} onChange={(value) => update(property.id, "type", value)} />
                <PropertySelect label="Standing du logement" value={property.standing} options={standings} onChange={(value) => update(property.id, "standing", value)} />
                {properties.length > 1 && <button className="text-link form-wide" type="button" onClick={() => setProperties(properties.filter(({ id }) => id !== property.id))}>Retirer le logement {index + 1}</button>}
              </fieldset>
            ))}
            {properties.length < maxProperties && <button className="text-link" type="button" onClick={() => {
              const id = nextId.current++;
              setProperties([...properties, { ...emptyProperty, id }]);
            }}>+ Ajouter un logement</button>}
            <button className="button button-yellow form-submit" type="submit">Obtenir mon estimation</button>
          </> : <>
            <div className="form-grid">
              {contactFields.map(([key, label, autoComplete, type]) => (
                <label key={key}>{label}<input type={type} autoComplete={autoComplete} maxLength={key === "email" ? 254 : key === "phone" ? 32 : 59} required value={contact[key]} onChange={(event) => setContact({ ...contact, [key]: event.target.value })} /></label>
              ))}
            </div>
            <div hidden><label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <button type="button" className="text-link" disabled={sending} onClick={() => goTo(1)}>← Retour aux logements</button>
            <button className="button button-yellow form-submit" type="submit" disabled={sending}>Finaliser mon estimation</button>
            <p className="privacy-note">Vos informations sont utilisées pour préparer votre estimation et vous recontacter à ce sujet. Pour en savoir plus, consultez notre <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.</p>
            {sending && <p role="status">Envoi en cours…</p>}
          </>}
          {error && <p className="form-feedback error" role="alert">{error}</p>}
        </form>
      )}
    </div>
  );
}
