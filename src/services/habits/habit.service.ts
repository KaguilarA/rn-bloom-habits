import type { Habit } from '../../contracts/habits/habit.ts';

/**
 * Keep the unpadded local-calendar format used by existing habit history.
 */
export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/**
 * Validate stored habits before the feature reads completion history.
 */
export function isHabits(value: unknown): value is Habit[] {
  return (
    Array.isArray(value) &&
    value.every(
      (h) =>
        typeof h === 'object' &&
        h !== null &&
        typeof h.id === 'string' &&
        typeof h.title === 'string' &&
        typeof h.goal === 'string' &&
        Array.isArray(h.days) &&
        h.days.every((d: unknown) => typeof d === 'string'),
    )
  );
}

/**
 * Toggle completion for exactly one habit and one local-calendar day.
 */
export function toggleHabit(habits: Habit[], id: string, today: string): Habit[] {
  return habits.map((h) =>
    h.id === id
      ? {
          ...h,
          days: h.days.includes(today) ? h.days.filter((d) => d !== today) : [...h.days, today],
        }
      : h,
  );
}

/**
 * Produce the seven displayed local days ending at the supplied clock date.
 */
export function lastWeek(now: Date) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - 6 + i);
    return {
      key: dayKey(d),
      label: ['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.getDay()],
      day: d.getDate(),
    };
  });
}
