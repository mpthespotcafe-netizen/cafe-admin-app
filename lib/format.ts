export const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export const shortDate = new Intl.DateTimeFormat("es-MX", {
  day: "2-digit",
  month: "short",
});

export const dateTime = new Intl.DateTimeFormat("es-MX", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function startOfWeek(date = new Date()) {
  const result = new Date(date);
  const day = result.getDay();
  const difference = result.getDate() - day + (day === 0 ? -6 : 1);
  result.setDate(difference);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function isToday(value: string) {
  const date = new Date(value);
  const today = new Date();
  return date.toDateString() === today.toDateString();
}
