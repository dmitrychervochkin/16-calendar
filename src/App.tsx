import { useState } from "react";
import "./App.scss";
import { Calendar } from "./components";
import { Moon, MoveRight, Sun } from "lucide-react";

const ENTRIES = [
    { id: 1, date: "2025-08-04", time: "8 AM", title: "Breakfast" },
    {
        id: 2,
        date: "2025-08-05",
        time: "8:30 AM",
        title: "Take Ellie for a walk",
    },
    {
        id: 3,
        date: "2025-08-05",
        time: "10 AM",
        title: "Dial into morning check-in",
    },
    { id: 4, date: "2025-08-04", time: "10 AM", title: "Travel to venue" },
    { id: 5, date: "2025-08-04", time: "10:30 AM", title: "Ceremony" },
];

function App() {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    return (
        <div className={`app ${theme}-theme`}>
            <div className="app__actions">
                <p>
                    Change theme on
                    <MoveRight />
                </p>
                {theme === "dark" && (
                    <Sun
                        className="app__actions--btn"
                        onClick={() => setTheme("light")}
                    />
                )}
                {theme === "light" && (
                    <Moon
                        className="app__actions--btn"
                        onClick={() => setTheme("dark")}
                    />
                )}
            </div>

            <Calendar theme={theme} entries={ENTRIES} />
        </div>
    );
}

export default App;
