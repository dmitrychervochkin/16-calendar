export function formatDateKey(date: Date, day: number): string {
    const d = new Date(date.getFullYear(), date.getMonth(), day);
    return d.toISOString().split("T")[0]; // YYYY-MM-DD
}
