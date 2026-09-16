import { locales, type Locale } from "./locales";

export const contact = {
  email: "karloseduardosanchez@hotmail.com",
  phone: "+55 (14) 98133-5318",
  github: "https://github.com/KarlosSanchez18",
  // Public profile linked from Karlos's GitHub profile.
  linkedin: "https://www.linkedin.com/in/karlos-sanchez-379953305/",
};

export function contactLinks(locale: Locale) {
  const message = locales[locale].contact;
  return {
    whatsapp: "https://wa.me/5514981335318?text=" + encodeURIComponent(message.whatsappMessage).replace(/'/g, "%27"),
    email: "mailto:" + contact.email + "?subject=" + encodeURIComponent(message.subject) + "&body=" + encodeURIComponent(message.body),
  };
}
