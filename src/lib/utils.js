export const isActive = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

export const whatsappLink = (number, text = "Hello, I need an appointment.") =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

// ---- Text case helpers (Caps Lock / ALL CAPS input handling) ----

// "RAJESH kumar" -> "Rajesh Kumar". Keeps initials like "S." and prefixes like "Dr." readable.
export const toNameCase = (value = "") =>
  value
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/(^|[\s\-'’.])([a-z])/g, (_, sep, ch) => sep + ch.toUpperCase());

// True when most letters are uppercase (typical Caps Lock mistake), ignoring short text.
export const isShouting = (value = "") => {
  const letters = value.replace(/[^A-Za-z]/g, "");
  if (letters.length < 8) return false;
  const upper = letters.replace(/[^A-Z]/g, "").length;
  return upper / letters.length > 0.7;
};

// "HELLO. I NEED HELP" -> "Hello. I need help". Only applied when the text is shouting.
export const toSentenceCase = (value = "") => {
  const text = value.trim();
  if (!isShouting(text)) return text;
  return text
    .toLowerCase()
    .replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, lead, ch) => lead + ch.toUpperCase())
    .replace(/\bi\b/g, "I");
};

export const toPolicyCode = (value = "") => value.replace(/\s+/g, "").toUpperCase();
