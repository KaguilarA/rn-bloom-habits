import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import type { ShellProps } from '../../contracts/ui/shell-props.ts';
import { styles as s } from '../../styles/common.styles.ts';

/**
 * Render the shared scroll and keyboard layout without owning feature state.
 */
export function Shell({ children, eyebrow, title, subtitle }: ShellProps) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}>
        <View style={s.brand}>
          <Text style={s.logo}>●</Text>
          <Text style={s.eyebrow}>{eyebrow}</Text>
          <Text style={s.edition}>DEMO / 01</Text>
        </View>
        <Text style={s.title}>{title}</Text>
        <Text style={s.subtitle}>{subtitle}</Text>
        {children}
        <Text style={s.footer}>HECHO CON REACT NATIVE · PORTAFOLIO</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
