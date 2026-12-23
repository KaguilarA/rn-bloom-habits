/**
 * Input contract for the shared native action control.
 */
export interface ButtonProps {
  /**
   * Visible action label.
   */ label: string;
  /**
   * Action to run after an enabled press.
   */ onPress: () => void;
  /**
   * Whether the action uses the selected visual treatment.
   */ active?: boolean;
  /**
   * Whether input must remain blocked.
   */ disabled?: boolean;
}
