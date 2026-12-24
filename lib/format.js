const dateFormatter = new Intl.DateTimeFormat("uz-UZ", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Tashkent",
});

export function formatDate(value) {
  return value ? dateFormatter.format(new Date(value)) : "—";
}