import { services } from "./services";

export const keys = [
  "name",
  "email",
  "phone",
  "country",
  "service",
  "message",
] as const;
export type Fields = Record<(typeof keys)[number], string>;
export const limits = {
  name: 120,
  email: 254,
  phone: 30,
  country: 90,
  service: 60,
  message: 3000,
};
const catalog = new Set(services(false).map((s) => s.slug));

export function validate(raw: unknown) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  if (
    input.website ||
    Object.keys(input).some((k) => !Object.hasOwn(limits, k) && k !== "website")
  )
    return null;
  const clean = {} as Fields;
  for (const key of keys) {
    const value = input[key];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.length > limits[key] ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value) ||
      (key !== "message" && /[\r\n]/.test(value))
    )
      return null;
    clean[key] = value.trim();
  }
  clean.phone = clean.phone.replace(/[٠-٩]/g, (d) =>
    String(d.charCodeAt(0) - 1632),
  );
  if (
    !/^\+?[0-9 ()-]+$/.test(clean.phone) ||
    !/^\d{7,15}$/.test(clean.phone.replace(/\D/g, ""))
  )
    return null;
  if (!/^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)+$/.test(clean.email)) return null;
  if (
    !catalog.has(clean.service) ||
    !/[\p{L}]/u.test(clean.name) ||
    !/[\p{L}]/u.test(clean.country)
  )
    return null;
  return clean;
}
