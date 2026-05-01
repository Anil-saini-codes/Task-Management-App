const TASK_STORAGE_KEY = 'taskboard-tasks';
const THEME_STORAGE_KEY = 'taskboard-theme';

export function fetchTasks() {
  try {
    const raw = window.localStorage.getItem(TASK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to fetch tasks from localStorage', error);
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to localStorage', error);
  }
}

export function fetchTheme() {
  return window.localStorage.getItem(THEME_STORAGE_KEY) || 'light';
}

export function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error('Failed to save theme', error);
  }
}
