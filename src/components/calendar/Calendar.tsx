import { ChevronLeft, ChevronRight } from "lucide-react";
import { generateCalendarDays, getCurrentMonthYear, isSameDate } from "./utils";
import "./calendar.scss";
import { useState } from "react";

type Entry = {
    date: string;
    id: number;
    title: string;
    time: string;
};

interface CalendarProps {
    theme: "dark" | "light";
    entries: Entry[];
}

export const Calendar = ({ theme, entries }: CalendarProps) => {
    const [currentDate, setCurrentDate] = useState<Date>(new Date());
    const days = generateCalendarDays(currentDate);

    const handlePrevMonth = () => {
        setCurrentDate(
            (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
        );
    };

    const handleNextMonth = () => {
        setCurrentDate(
            (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
        );
    };

    console.log(currentDate);

    return (
        <div className={`calendar ${theme}-theme`}>
            <div className="calendar__header">
                {getCurrentMonthYear(currentDate)}
                <div className="calendar__header--actions">
                    <ChevronLeft size="25px" onClick={handlePrevMonth} />
                    <ChevronRight size="25px" onClick={handleNextMonth} />
                </div>
            </div>
            <div className={`calendar__main ${theme}-theme`}>
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                    <div key={d} className="calendar__main--cell">
                        {d}
                    </div>
                ))}

                {days.map((day, index) => (
                    <div
                        key={index}
                        className={`calendar__main--cell ${theme}-theme ${
                            day === currentDate.getDate() ? "current" : ""
                        }`}
                        onClick={() =>
                            day &&
                            setCurrentDate(
                                new Date(
                                    currentDate.getFullYear(),
                                    currentDate.getMonth(),
                                    day
                                )
                            )
                        }
                    >
                        {day ?? ""}
                    </div>
                ))}
            </div>
            <div className="calendar__footer">
                {entries.map(
                    ({ id, date, title, time }) =>
                        isSameDate(currentDate, date) && (
                            <div key={id}>
                                <p>{time}</p>
                                <div>{title}</div>
                            </div>
                        )
                )}
            </div>
        </div>
    );
};
