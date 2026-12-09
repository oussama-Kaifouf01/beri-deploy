export const propertyTypes = ["T1", "T2", "T3+", "Villa"];
export const standings = ["À meubler", "Classique, meublé", "Haut de gamme"];
export const maxProperties = 8;

export type Property = { postalCode: string; area: string; type: string; standing: string };
export type Contact = { lastName: string; firstName: string; email: string; phone: string };

export function propertyError(property: Property) {
  if (!/^\d{5}$/.test(property.postalCode)) return "Saisissez un code postal à cinq chiffres.";
  if (!/^\d+$/.test(property.area) || Number(property.area) < 1 || Number(property.area) > 2000) return "Indiquez une surface entière entre 1 et 2 000 m².";
  if (!propertyTypes.includes(property.type)) return "Sélectionnez un type de logement.";
  if (!standings.includes(property.standing)) return "Sélectionnez le standing du logement.";
  return "";
}

export function contactError(contact: Contact) {
  if ([contact.firstName, contact.lastName].some((name) => !/^[\p{L}\p{M} .’'-]{1,59}$/u.test(name.trim()))) return "Vérifiez votre nom et votre prénom.";
  if (contact.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) return "Saisissez une adresse e-mail valide.";
  if (contact.phone.length > 32 || !/^\+?\d{9,15}$/.test(contact.phone.replace(/[ ().-]/g, ""))) return "Saisissez un numéro de téléphone valide.";
  return "";
}
