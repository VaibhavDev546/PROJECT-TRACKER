const options = (map) => Object.entries(map).map(([value, [label, tone]]) => ({ value, label, tone }));

const gray = 'bg-slate-100 text-slate-700';
const blue = 'bg-blue-100 text-blue-700';
const green = 'bg-emerald-100 text-emerald-700';
const amber = 'bg-amber-100 text-amber-800';
const red = 'bg-red-100 text-red-700';
const violet = 'bg-violet-100 text-violet-700';

export const PROJECT_STATUS = options({
  PLANNING: ['Planning', violet],
  IN_PROGRESS: ['In Progress', blue],
  ON_HOLD: ['On Hold', amber],
  COMPLETED: ['Completed', green],
  ARCHIVED: ['Archived', gray],
});
export const MODULE_STATUS = options({
  NOT_STARTED: ['Not Started', gray],
  IN_PROGRESS: ['In Progress', blue],
  COMPLETED: ['Completed', green],
  ON_HOLD: ['On Hold', amber],
});
export const FEATURE_STATUS = options({
  PENDING: ['Pending', gray],
  IN_PROGRESS: ['In Progress', blue],
  COMPLETED: ['Completed', green],
  BLOCKED: ['Blocked', red],
});
export const PRIORITY = options({
  LOW: ['Low', gray],
  MEDIUM: ['Medium', blue],
  HIGH: ['High', amber],
  URGENT: ['Urgent', red],
});
export const NOTE_TYPE = options({
  IMPLEMENTATION: ['Implementation', blue],
  BUG: ['Bug', red],
  TECHNICAL_DECISION: ['Technical Decision', violet],
  TODO: ['TODO', amber],
  GENERAL: ['General', gray],
});
export const ACTIONS = options({
  PROJECT_CREATED: ['Project created', violet],
  PROJECT_UPDATED: ['Project updated', gray],
  PROJECT_STATUS_CHANGED: ['Project status changed', blue],
  MODULE_CREATED: ['Module created', violet],
  MODULE_STATUS_CHANGED: ['Module status changed', blue],
  MODULE_DELETED: ['Module deleted', red],
  FEATURE_CREATED: ['Feature created', violet],
  FEATURE_UPDATED: ['Feature updated', gray],
  FEATURE_COMPLETED: ['Feature completed', green],
  FEATURE_DELETED: ['Feature deleted', red],
  NOTE_CREATED: ['Note added', amber],
});
