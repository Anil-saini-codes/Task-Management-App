import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const priorityStyles = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",
  medium:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  high: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200",
};

const statuses = [
  { value: "backlog", label: "Backlog" },
  { value: "inProgress", label: "In Progress" },
  { value: "inReview", label: "In Review" },
  { value: "done", label: "Done" },
];

const TaskForm = ({ open, onClose, onSubmit, initialData }) => {
  const [values, setValues] = useState({
    title: "",
    description: "",
    assignee: "",
    priority: "medium",
    status: "backlog",
    dueDate: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setValues({
        title: initialData.title,
        description: initialData.description,
        assignee: initialData.assignee,
        priority: initialData.priority,
        status: initialData.status,
        dueDate: initialData.dueDate || "",
      });
    } else {
      setValues((current) => ({
        ...current,
        title: "",
        description: "",
        assignee: "",
        priority: "medium",
        status: "backlog",
        dueDate: "",
      }));
    }
    setError("");
  }, [initialData, open]);

  const isEditing = Boolean(initialData);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!values.title.trim()) {
      setError("Title is required.");
      return;
    }
    onSubmit({ ...initialData, ...values });
    onClose();
  };

  const fieldStyles =
    "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-900";

  const submitLabel = isEditing ? "Update task" : "Create task";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 modal-backdrop" onClick={onClose} />
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 max-h-[calc(100vh-4rem)] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">
                  {submitLabel}
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Add or edit a task with clear details, due date, and workflow
                  stage.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                ×
              </button>
            </div>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Title
                </label>
                <input
                  value={values.title}
                  onChange={(event) =>
                    setValues({ ...values, title: event.target.value })
                  }
                  className={fieldStyles}
                  placeholder="Implement project workflow"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Description
                </label>
                <textarea
                  rows="4"
                  value={values.description}
                  onChange={(event) =>
                    setValues({ ...values, description: event.target.value })
                  }
                  className={fieldStyles}
                  placeholder="Add supporting details, checkpoints, or acceptance criteria."
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    Assignee
                  </span>
                  <input
                    value={values.assignee}
                    onChange={(event) =>
                      setValues({ ...values, assignee: event.target.value })
                    }
                    className={`${fieldStyles} mt-2`}
                    placeholder="Add a teammate"
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    Due date
                  </span>
                  <input
                    type="date"
                    value={values.dueDate}
                    onChange={(event) =>
                      setValues({ ...values, dueDate: event.target.value })
                    }
                    className={`${fieldStyles} mt-2`}
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    Priority
                  </span>
                  <select
                    value={values.priority}
                    onChange={(event) =>
                      setValues({ ...values, priority: event.target.value })
                    }
                    className={`${fieldStyles} mt-2`}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    Status
                  </span>
                  <select
                    value={values.status}
                    onChange={(event) =>
                      setValues({ ...values, status: event.target.value })
                    }
                    className={`${fieldStyles} mt-2`}
                  >
                    {statuses.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {error ? (
                <p className="text-sm text-rose-600 dark:text-rose-300">
                  {error}
                </p>
              ) : null}
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex justify-center rounded-2xl border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700 active:scale-[0.98]"
                >
                  {submitLabel}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default TaskForm;
