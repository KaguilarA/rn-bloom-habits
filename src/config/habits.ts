import type { Habit } from '../contracts/habits/habit.ts';

/**
 * Existing storage identity, retained without migrating user records.
 */ export const HABITS_KEY = 'bloom.habits.v1';

/**
 * Stable first-launch habits used only when storage is empty.
 */ export const initialHabits: Habit[] = [
  { id: '1', title: 'Mover el cuerpo', goal: '20 minutos de movimiento', days: [] },
  { id: '2', title: 'Leer un poco', goal: '10 páginas, nuevas ideas', days: [] },
  { id: '3', title: 'Tomar agua', goal: 'Una pausa para hidratarte', days: [] },
];
