export const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

export const STATUSES = ['Todo', 'In Progress', 'Review', 'Completed'];

export const PRIORITY_STYLES = {
  Low: {
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  Medium: {
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  High: {
    badge: 'bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400',
    dot: 'bg-orange-500',
  },
  Urgent: {
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
    dot: 'bg-rose-500',
  },
};

export const STATUS_STYLES = {
  Todo: {
    badge: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
    accent: 'from-slate-400 to-slate-500',
  },
  'In Progress': {
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    accent: 'from-blue-500 to-cyan-400',
  },
  Review: {
    badge: 'bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400',
    accent: 'from-violet-500 to-purple-500',
  },
  Completed: {
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
    accent: 'from-emerald-500 to-teal-400',
  },
};

export const CATEGORY_OPTIONS = [
  'General',
  'Work',
  'Personal',
  'Design',
  'Development',
  'Marketing',
  'Finance',
  'Study',
];
