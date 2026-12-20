import { site } from "../config/site";

export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? site.contact.whatsappMessage);
  return `https://wa.me/${site.contact.whatsapp}?text=${text}`;
}