import { Pressable, Text } from 'react-native';
import type { ButtonProps } from '../../contracts/ui/button-props.ts';
import { styles as s } from '../../styles/common.styles.ts';

/**
 * Render the accessible action control used by this feature.
 */
export function Button({ label, onPress, active = false, disabled = false }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        active && s.active,
        { opacity: disabled ? 0.4 : pressed ? 0.65 : 1 },
      ]}
    >
      <Text style={[s.buttonText, active && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}
