export function isSameDate(date: Date, dateString: string): boolean {
    const target = new Date(dateString);
    return (
        date.getFullYear() === target.getFullYear() &&
        date.getMonth() === target.getMonth() &&
        date.getDate() === target.getDate()
    );
}
