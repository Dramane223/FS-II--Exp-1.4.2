import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
} from 'date-fns';

// Generates a full grid of days (including leading/trailing days from
// adjacent months) so the calendar always shows complete weeks
export function generateCalendarDays(currentDate) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);

  const days = [];
  let day = gridStart;

  while (day <= gridEnd) {
    days.push(day);
    day = addDays(day, 1);
  }

  return days;
}

export function formatDateKey(date) {
  return format(date, 'yyyy-MM-dd');
}

export { isSameMonth, isSameDay, format };