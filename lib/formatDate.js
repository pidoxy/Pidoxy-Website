const long = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const short = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

export const longDate = (iso) => long.format(new Date(`${iso}T00:00:00Z`));
export const shortDate = (iso) => short.format(new Date(`${iso}T00:00:00Z`));
