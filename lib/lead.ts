import { classes, courseOptions } from "./content";

export const mobileLength = 10;
export const mobilePattern = "[6-9][0-9]{9}";

export function parseLead(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const { name, mobile, currentClass, course, consent } = input as Record<string, unknown>;

  if (typeof name !== "string" || !name.trim() || name.length > 150 ||
      typeof mobile !== "string" || mobile.length !== mobileLength || !new RegExp(`^${mobilePattern}$`).test(mobile) ||
      !classes.some((option) => option === currentClass) ||
      !courseOptions.some((option) => option === course) || consent !== true) return null;

  return { name: name.trim(), mobile, currentClass, course, consent };
}
