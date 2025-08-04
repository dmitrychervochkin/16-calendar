export function getCurrentMonthYear(now: string | Date = new Date()): string {
    const date = typeof now === "string" ? new Date(now) : now;
    return date.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
    });
}
