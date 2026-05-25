const HTML_ENTITY_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
};

const HTML_ENTITY_REGEX = /[&<>"'/]/g;

export function sanitizeString(input: string): string {
  return input.replace(
    HTML_ENTITY_REGEX,
    (char) => HTML_ENTITY_MAP[char] || char
  );
}

export function sanitizeFormData<T extends Record<string, unknown>>(
  data: T
): T {
  const sanitized = { ...data };
  for (const key of Object.keys(sanitized)) {
    const value = sanitized[key];
    if (typeof value === "string") {
      (sanitized as Record<string, unknown>)[key] = sanitizeString(
        value.trim()
      );
    }
  }
  return sanitized;
}
