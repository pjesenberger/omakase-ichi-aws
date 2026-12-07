// Date helpers: dates are stored as YYYY-MM-DD and shown as "12 Dec 2026", times are Bangkok time

const display = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" });

export const formatDate = (date: string) => display.format(new Date(date));

export const today = () => iso.format(new Date());

export const isUpcoming = (date: string, time: string) => new Date(`${date}T${time}:00+07:00`) > new Date();
