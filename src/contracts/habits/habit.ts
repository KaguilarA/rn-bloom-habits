/**
 * Local daily habit and the dates marked as complete.
 */
export interface Habit {
  /**
   * Stable identity of the user's habit.
   */ id: string;
  /**
   * User-visible name of the habit.
   */ title: string;
  /**
   * Short description displayed below the habit title.
   */ goal: string;
  /**
   * Legacy local-calendar keys of completed days.
   */ days: string[];
}
