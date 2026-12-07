// Form checks shared by the server actions

export const passwordRule = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
export const phoneRule = /^[0-9+ ]{9,15}$/;
export const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const dateRule = /^\d{4}-\d{2}-\d{2}$/;

export function parseBirthDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, y, m, d] = match.map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;

  const now = new Date();
  const oldest = new Date(Date.UTC(now.getUTCFullYear() - 120, now.getUTCMonth(), now.getUTCDate()));
  if (date > now || date < oldest) return null;

  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
