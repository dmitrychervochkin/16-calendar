export function generateCalendarDays(date: Date): (number | null)[] {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    let startDay = firstDayOfMonth.getDay(); // 0 (Sun) - 6 (Sat)

    // Сдвиг, чтобы неделя начиналась с понедельника
    startDay = (startDay + 6) % 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: (number | null)[] = [];

    for (let i = 0; i < startDay; i++) {
        days.push(null);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        days.push(d);
    }

    while (days.length < 42) {
        days.push(null);
    }

    return days;
}
