import { createSelector } from '@reduxjs/toolkit';

export const selectTaskState = (state) => state.tasks;
export const selectTasks = createSelector(selectTaskState, (taskState) => taskState.tasks);
export const selectSearch = createSelector(selectTaskState, (taskState) => taskState.search);
export const selectFilters = createSelector(selectTaskState, (taskState) => taskState.filters);

export const selectFilteredTasks = createSelector(
  [selectTasks, selectSearch, selectFilters],
  (tasks, search, filters) => {
    const normalizedSearch = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(normalizedSearch);
      const matchesAssignee = filters.assignee === 'all' || task.assignee === filters.assignee;
      const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
      return matchesSearch && matchesAssignee && matchesPriority;
    });
  }
);

export const selectStatuses = createSelector(selectFilteredTasks, (tasks) => ({
  backlog: tasks.filter((task) => task.status === 'backlog'),
  inProgress: tasks.filter((task) => task.status === 'inProgress'),
  inReview: tasks.filter((task) => task.status === 'inReview'),
  done: tasks.filter((task) => task.status === 'done'),
}));

export const selectAssignees = createSelector(selectTasks, (tasks) => {
  return Array.from(new Set(tasks.map((task) => task.assignee || 'Unassigned'))).sort();
});
