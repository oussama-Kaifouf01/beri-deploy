"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type FormKind = "estimate" | "booking";

export function LeadForm({
  kind,
  privacyText,
  submitLabel,
  consentText,
}: {
  kind: FormKind;
  privacyText?: string;
  submitLabel?: string;
  consentText?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          city: formData.get("city"),
          propertyType: formData.get("propertyType"),
          rooms: formData.get("rooms"),
          area: formData.get("area"),
          preferredDate: formData.get("preferredDate"),
          preferredTime: formData.get("preferredTime"),
          message: formData.get("message"),
          consent: formData.get("consent") === "on",
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Votre demande n’a pas pu être envoyée.");
      setStatus("success");
      setFeedback(kind === "estimate"
        ? "Merci ! Votre demande d’estimation a bien été transmise."
        : "Merci ! Votre demande de rendez-vous a bien été transmise.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Une erreur est survenue. Réessayez ou appelez-nous.");
    }
  }

  return (
    <form className="lead-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Votre nom<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Votre e-mail<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Téléphone<input name="phone" type="tel" autoComplete="tel" required maxLength={32} /></label>
        <label>Ville du logement<input name="city" autoComplete="address-level2" required maxLength={120} /></label>
        {kind === "estimate" ? (
          <>
            <label>Type de logement
              <select name="propertyType" defaultValue="" required>
                <option value="" disabled>Choisir une option</option>
                <option>Appartement</option><option>Maison</option><option>Autre</option>
              </select>
            </label>
            <label>Nombre de pièces
              <select name="rooms" defaultValue="" required>
                <option value="" disabled>Choisir une option</option>
                <option>Studio</option><option>2 pièces</option><option>3 pièces</option>
                <option>4 pièces</option><option>5 pièces ou plus</option>
              </select>
            </label>
            <label>Surface (m²)<input name="area" type="number" min="1" max="2000" required /></label>
          </>
        ) : (
          <>
            <label>Date souhaitée<input name="preferredDate" type="date" required /></label>
            <label>Horaire souhaité
              <select name="preferredTime" defaultValue="" required>
                <option value="" disabled>Choisir un créneau</option>
                <option>10:00</option><option>11:00</option><option>14:00</option>
                <option>15:00</option><option>16:00</option><option>17:30</option>
              </select>
            </label>
          </>
        )}
        <label className="form-wide">Un détail à partager ? <span className="optional">(facultatif)</span>
          <textarea name="message" rows={4} maxLength={2000} />
        </label>
      </div>
      <label className="consent-check">
        <input type="checkbox" name="consent" required />
        <span>{consentText ?? "J’accepte d’être recontacté(e) au sujet de ma demande."}</span>
      </label>
      <button className="button button-yellow form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : submitLabel ?? (kind === "estimate" ? "Finaliser mon estimation" : "Confirmer ma demande")}
        <span aria-hidden="true">→</span>
      </button>
      <p className="privacy-note">
        {privacyText ?? (kind === "estimate"
          ? "Vos informations sont utilisées pour préparer votre estimation et vous recontacter à ce sujet. "
          : "Vos informations sont utilisées pour traiter votre demande de rendez-vous et vous recontacter à ce sujet. ")}
        {" "}Pour en savoir plus, consultez notre{" "}
        <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
      {feedback && <p className={`form-feedback ${status}`} role="status">{feedback}</p>}
    </form>
  );
}
