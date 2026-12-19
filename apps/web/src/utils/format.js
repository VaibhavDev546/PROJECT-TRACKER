// Calendar dates are stored as UTC midnight, so format them in UTC to avoid day shifts.
export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '—';

// Timestamps are shown in the viewer's own time zone.
export const formatDateTime = (value) =>
  value ? new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—';

export const toDateInput = (value) => (value ? value.slice(0, 10) : '');
