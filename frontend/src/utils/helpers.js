import { format, isToday, isTomorrow, isPast, formatDistanceToNow } from 'date-fns';

/**
 * Formats a date for display on task cards, e.g. "Today", "Tomorrow",
 * or "Jun 14".
 */
export const formatDueDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  return format(d, 'MMM d');
};

/**
 * Returns true if the given date is in the past (and therefore overdue
 * for a task that isn't completed).
 */
export const isOverdue = (date, completed) => {
  if (!date || completed) return false;
  return isPast(new Date(date)) && !isToday(new Date(date));
};

/**
 * Returns a human-friendly relative time, e.g. "3 hours ago".
 */
export const timeAgo = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

/**
 * Returns the user's initials from their full name for avatar fallbacks.
 */
export const getInitials = (name = '') => {
  return name
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
};

/**
 * Maps an activity log action string to a friendly human-readable label.
 */
export const ACTIVITY_LABELS = {
  created: 'created',
  updated: 'updated',
  status_changed: 'changed status of',
  completed: 'completed',
  archived: 'archived',
  restored: 'restored',
  comment_added: 'commented on',
};
