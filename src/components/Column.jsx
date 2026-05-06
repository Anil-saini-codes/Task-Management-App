import { motion } from "framer-motion";
import { useDroppable } from "@dnd-kit/core";

const Column = ({ id, title, count, children, color }) => {
  const { isOver, setNodeRef } = useDroppable({
    id,
  });

  return (
    <motion.section
      ref={setNodeRef}
      layout
      className={`flex min-h-[420px] min-w-0 max-w-full flex-col overflow-visible rounded-3xl p-4 shadow-md shadow-slate-200/50 transition-colors duration-300 ${
        isOver
          ? "bg-sky-50 ring-2 ring-sky-200 dark:bg-sky-950/50 dark:ring-sky-700"
          : "bg-gray-50 dark:bg-slate-800"
      } dark:shadow-none`}
    >
      <div className="sticky top-0 z-10 mb-4 flex items-center justify-between rounded-3xl bg-white/95 px-4 py-4 backdrop-blur dark:bg-slate-900/95">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-slate-100">
            {count}
          </p>
        </div>
        <span
          className={`rounded-2xl px-3 py-2 text-sm font-semibold ${color}`}
        >
          {count} items
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4">{children}</div>
    </motion.section>
  );
};

export default Column;
