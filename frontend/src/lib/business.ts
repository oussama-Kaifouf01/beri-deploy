export const phone = { label: "06 60 20 60 89", href: "https://wa.me/33660206089" };

export function bookingUrl() {
  const configured = process.env.BOOKING_CALENDAR_URL;
  if (!configured) return null;
  try {
    const url = new URL(configured);
    if (url.protocol === "https:" && !url.username && !url.password && !url.port &&
      ((url.hostname === "calendar.app.google" && url.pathname.length > 1) ||
        (url.hostname === "calendar.google.com" && /\/appointments\/schedules\/[^/]+/.test(url.pathname)))) return url.href;
  } catch {
    return null;
  }
  return null;
}

export const pricing = {
  short: process.env.APPROVED_SHORT_COMMISSION?.match(/^\d{1,2}(?:[,.]\d{1,2})? % (?:HT|TTC)$/)?.[0],
  medium: process.env.APPROVED_MEDIUM_COMMISSION?.match(/^\d{1,2}(?:[,.]\d{1,2})? % (?:HT|TTC)$/)?.[0],
};
