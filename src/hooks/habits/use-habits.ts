import { useState } from 'react';
import { HABITS_KEY, initialHabits } from '../../config/habits.ts';
import { dayKey, isHabits, lastWeek, toggleHabit } from '../../services/habits/habit.service.ts';
import { usePersistentState } from '../storage/use-persistent-state.ts';

/**
 * Coordinate habit input, today's completion and the persistent local snapshot.
 */
export function useHabits() {
  const store = usePersistentState(HABITS_KEY, initialHabits, isHabits);
  const [title, setTitle] = useState('');
  const today = dayKey(new Date());
  const week = lastWeek(new Date());
  const done = store.value.filter((h) => h.days.includes(today)).length;
  function toggle(id: string) {
    store.update((current) => toggleHabit(current, id, today));
  }
  function remove(id: string) {
    store.update((current) => current.filter((h) => h.id !== id));
  }
  function add() {
    if (!store.ready || !title.trim()) return;
    store.update((current) => [
      ...current,
      { id: Date.now().toString(), title: title.trim(), goal: 'Tu momento de cada día', days: [] },
    ]);
    setTitle('');
  }
  return { store, title, setTitle, today, week, done, toggle, remove, add };
}
