import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "../components/TaskCard.jsx";
import Column from "../components/Column.jsx";
import TaskForm from "../components/TaskForm.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Filters from "../components/Filters.jsx";
import {
  addTask,
  deleteTask,
  moveTask,
  setFilters,
  setSearch,
  updateTask,
} from "../features/tasks/taskSlice.js";
import { loadTasks } from "../features/tasks/taskSlice.js";
import {
  selectAssignees,
  selectFilters,
  selectSearch,
  selectStatuses,
} from "../features/tasks/selectors.js";

const statusMeta = {
  backlog: {
    title: "Backlog",
    color: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-200",
  },
  inProgress: {
    title: "In Progress",
    color:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  },
  inReview: {
    title: "In Review",
    color:
      "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-200",
  },
  done: {
    title: "Done",
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",
  },
};

const Board = () => {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const search = useSelector(selectSearch);
  const tasksByStatus = useSelector(selectStatuses);
  const assignees = useSelector(selectAssignees);
  const { loading, error } = useSelector((state) => state.tasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [toast, setToast] = useState("");
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const combinedCount = useMemo(
    () =>
      Object.values(tasksByStatus).reduce((sum, list) => sum + list.length, 0),
    [tasksByStatus],
  );

  const openCreateModal = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setModalOpen(true);
  };

  const handleSubmit = (task) => {
    if (task.id) {
      dispatch(updateTask(task));
      setToast("Task updated successfully.");
    } else {
      dispatch(addTask(task));
      setToast("Task created successfully.");
    }
    window.setTimeout(() => setToast(""), 2800);
  };

  const handleMove = (id, status) => {
    dispatch(moveTask({ id, status }));
    setToast("Task moved successfully.");
    window.setTimeout(() => setToast(""), 2800);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Delete this task? This cannot be undone.",
    );
    if (confirmed) {
      dispatch(deleteTask(id));
      setToast("Task removed from board.");
      window.setTimeout(() => setToast(""), 2800);
    }
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // If dropping on a column (not another task)
    if (overId.startsWith("column-")) {
      const newStatus = overId.replace("column-", "");
      dispatch(moveTask({ id: activeId, status: newStatus }));
      setToast("Task moved successfully.");
      window.setTimeout(() => setToast(""), 2800);
    }

    setActiveId(null);
  };

  const handleSearch = (value) => {
    dispatch(setSearch(value));
  };

  const handleFilterChange = (payload) => {
    dispatch(setFilters(payload));
  };

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-4">
          <SearchBar value={search} onSearch={handleSearch} />
          <Filters
            assignees={assignees}
            filters={filters}
            onChange={handleFilterChange}
          />
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                Quick actions
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-slate-50">
                Board controls
              </h2>
            </div>
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-700 active:scale-[0.98]"
            >
              Add task
            </button>
          </div>
          <div className="mt-6 grid gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-950">
            <div className="rounded-3xl bg-white p-4 text-sm text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {combinedCount}
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                Total tasks matching filters
              </p>
            </div>
            <div className="rounded-3xl bg-white p-4 text-sm text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {assignees.length || 1}
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                Assignee options available
              </p>
            </div>
          </div>
        </div>
      </div>

      {toast ? (
        <div className="pointer-events-none fixed bottom-6 right-6 z-50 max-w-sm px-4 sm:px-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="pointer-events-auto rounded-3xl border border-sky-200 bg-sky-50 px-5 py-4 text-sm text-slate-900 shadow-sm transition dark:border-sky-700 dark:bg-sky-950 dark:text-slate-100"
          >
            {toast}
          </motion.div>
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200">
            <svg
              className="h-10 w-10 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="12" cy="12" r="10" strokeWidth="4" opacity="0.2" />
              <path
                d="M4 12a8 8 0 018-8"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            Loading your workflow board...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-center shadow-soft dark:border-rose-700 dark:bg-rose-950">
          <p className="text-lg font-semibold text-rose-700 dark:text-rose-200">
            {error}
          </p>
          <button
            type="button"
            onClick={() => dispatch(loadTasks())}
            className="mt-4 inline-flex rounded-2xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 active:scale-[0.98]"
          >
            Retry
          </button>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {Object.entries(tasksByStatus).map(([status, tasks]) => (
              <Column
                key={status}
                id={`column-${status}`}
                title={statusMeta[status].title}
                count={tasks.length}
                color={statusMeta[status].color}
              >
                <SortableContext
                  items={tasks.map((task) => task.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {tasks.length > 0 ? (
                    <AnimatePresence mode="popLayout">
                      {tasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          id={task.id}
                          task={task}
                          onEdit={openEditModal}
                          onMove={handleMove}
                          onDelete={handleDelete}
                        />
                      ))}
                    </AnimatePresence>
                  ) : (
                    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-100 px-4 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                      {search ||
                      filters.assignee !== "all" ||
                      filters.priority !== "all"
                        ? "No tasks matched your current search and filters."
                        : "No tasks available in this stage yet."}
                    </div>
                  )}
                </SortableContext>
              </Column>
            ))}
          </div>
          <DragOverlay>
            {activeId
              ? (() => {
                  const activeTask = Object.values(tasksByStatus)
                    .flat()
                    .find((task) => task.id === activeId);
                  return activeTask ? (
                    <TaskCard
                      id={activeId}
                      task={activeTask}
                      onEdit={() => {}}
                      onMove={() => {}}
                      onDelete={() => {}}
                      isDragging
                    />
                  ) : null;
                })()
              : null}
          </DragOverlay>
        </DndContext>
      )}

      <TaskForm
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={selectedTask}
      />
    </div>
  );
};

export default Board;
