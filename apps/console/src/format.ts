// free signals: https://194-242-56-10.sslip.io/m/gh
export function formatUtc(value: string): string {
  return `${new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(value))} UTC`;
}
