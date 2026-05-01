import { useEffect } from "react";
import Board from "./pages/Board.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { loadTasks } from "./features/tasks/taskSlice.js";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("taskboard-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const theme = savedTheme || (prefersDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, []);

  useEffect(() => {
    dispatch(loadTasks());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 rounded-3xl bg-white/80 px-5 py-6 shadow-soft backdrop-blur dark:bg-slate-900/90">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-sky-600">
                  Workflow dashboard
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-50">
                  Task Board
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                  Manage task progress with elegant filters, smart search, and
                  lightweight workflow controls.
                </p>
              </div>
              <ThemeToggle />
            </div>
          </div>
          <Board />
        </div>
      </div>
    </div>
  );
}

export default App;
