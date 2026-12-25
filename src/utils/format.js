/**
 * Formatting & semantic display helpers for Wanderly.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric amount into Indian Rupees (e.g. 107900 -> "₹1,07,900").
 */
export function formatPriceINR(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return inrFormatter.format(0);
  }
  return inrFormatter.format(numeric);
}

/**
 * Formats a JS Date, ISO string, or Firestore Timestamp into a readable date.
 */
export function formatDate(value, fallback = 'Date not specified') {
  if (!value) return fallback;

  let dateObj;
  if (typeof value === 'object' && typeof value.toDate === 'function') {
    dateObj = value.toDate();
  } else if (value instanceof Date) {
    dateObj = value;
  } else {
    dateObj = new Date(value);
  }

  if (Number.isNaN(dateObj.getTime())) {
    return fallback;
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dateObj);
}

/**
 * Returns today's date in YYYY-MM-DD format (local timezone) for date input `min`.
 */
export function getTodayInputDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Maps trip difficulty labels to consistent badge styling.
 */
export function getDifficultyMeta(difficulty) {
  const normalized = String(difficulty || '').toLowerCase();
  if (normalized === 'easy') {
    return { label: difficulty || 'Easy', badgeClass: 'w-badge-teal' };
  }
  if (normalized === 'moderate') {
    return { label: difficulty || 'Moderate', badgeClass: 'w-badge-amber' };
  }
  if (normalized === 'challenging') {
    return { label: difficulty || 'Challenging', badgeClass: 'w-badge-rose' };
  }
  return { label: difficulty || 'Standard', badgeClass: 'w-badge-navy' };
}

/**
 * Extracts 1-2 uppercase initials from a user's display name or email.
 */
export function getInitials(nameOrEmail) {
  if (!nameOrEmail) return 'W';
  const cleaned = String(nameOrEmail).trim();
  const parts = cleaned.includes('@')
    ? cleaned.split('@')[0].split(/[._\-\s]+/)
    : cleaned.split(/\s+/);
  const filtered = parts.filter(Boolean);
  if (filtered.length === 0) return 'W';
  if (filtered.length === 1) return filtered[0].slice(0, 2).toUpperCase();
  return (filtered[0][0] + filtered[1][0]).toUpperCase();
}
