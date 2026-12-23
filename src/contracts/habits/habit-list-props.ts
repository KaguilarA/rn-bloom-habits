import type { useHabits } from '../../hooks/habits/use-habits.ts';

/**
 * Read-only presentation contract inferred from the owning habit hook.
 */
export interface HabitListProps {
  /**
   * Current habit state and actions; the import is erased at runtime.
   */ vm: ReturnType<typeof useHabits>;
}
