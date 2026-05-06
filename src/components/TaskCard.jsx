import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

const badgeStyles = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200",
  medium:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200",
  high: "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200",
};

const statusLabel = {
  backlog: "Backlog",
  inProgress: "In Progress",
  inReview: "In Review",
  done: "Done",
};

const statusOptions = [
  { value: "backlog", label: "Backlog" },
  { value: "inProgress", label: "In Progress" },
  { value: "inReview", label: "In Review" },
  { value: "done", label: "Done" },
];

const TaskCard = ({
  id,
  task,
  onEdit,
  onMove,
  onDelete,
  isDragging = false,
}) => {
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "done";

  const [statusOpen, setStatusOpen] = useState(false);
  const statusRef = useRef(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging: isCardDragging,
  } = useDraggable({
    id,
    disabled: isDragging || statusOpen,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  useEffect(() => {
    const handler = (event) => {
      if (statusRef.current && !statusRef.current.contains(event.target)) {
        setStatusOpen(false);
      }
    };

    window.addEventListener("pointerdown", handler);
    window.addEventListener("touchstart", handler);

    return () => {
      window.removeEventListener("pointerdown", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, []);

  return (
    <motion.article
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{
        opacity: isCardDragging ? 0.5 : 1,
        y: isCardDragging ? 0 : 0,
      }}
      exit={{ opacity: 0, y: -16 }}
      whileHover={{ y: isCardDragging ? 0 : -4 }}
      transition={{ duration: 0.25 }}
      className={`min-w-0 w-full overflow-visible rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800 cursor-grab active:cursor-grabbing ${
        isCardDragging
          ? "shadow-2xl rotate-2 scale-105 z-50"
          : "hover:-translate-y-1"
      } ${isOverdue ? "ring-2 ring-rose-300 dark:ring-rose-500/50" : ""}`}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
            {statusLabel[task.status]}
          </p>
          <h3 className="mt-3 min-w-0 break-words text-lg font-semibold text-slate-950 dark:text-slate-100">
            {task.title}
          </h3>
        </div>
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <p className="mt-4 break-words text-sm leading-6 text-slate-600 dark:text-slate-300">
        {task.description || "No description added."}
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
          Assigned to <strong>{task.assignee || "Unassigned"}</strong>
        </div>
        <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          ref={statusRef}
          className="relative min-w-0 flex-1 sm:flex-[1_1_220px]"
        >
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => setStatusOpen((current) => !current)}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-left text-sm font-semibold text-slate-100 shadow-inner shadow-slate-950/40 transition hover:border-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          >
            <span className="block truncate">{statusLabel[task.status]}</span>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </button>

          <AnimatePresence>
            {statusOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute left-0 right-0 z-50 mt-3 min-w-full overflow-hidden rounded-3xl border border-slate-700 bg-slate-950/95 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
              >
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => {
                      onMove(task.id, option.value);
                      setStatusOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-left text-sm font-medium transition ${
                      task.status === option.value
                        ? "bg-slate-900 text-sky-300"
                        : "text-slate-100 hover:bg-slate-900/80 hover:text-white"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap gap-2 justify-end">
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => onEdit(task)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:w-auto"
          >
            Edit
          </button>
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 active:scale-[0.98] sm:w-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M9 3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V5h5a1 1 0 1 1 0 2h-1v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7H4a1 1 0 1 1 0-2h5V3.5zm2 1.5V5h2v-.5H11zm-3 4a1 1 0 0 1 2 0v9a1 1 0 1 1-2 0V9zm5 0a1 1 0 0 1 2 0v9a1 1 0 1 1-2 0V9z" />
            </svg>
            Delete
          </button>
        </div>
      </div>
      {isOverdue ? (
        <p className="mt-3 text-sm font-semibold text-rose-600 dark:text-rose-300">
          Overdue task
        </p>
      ) : null}
    </motion.article>
  );
};

export default TaskCard;
