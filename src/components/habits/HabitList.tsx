import { Text, View } from 'react-native';
import type { HabitListProps } from '../../contracts/habits/habit-list-props.ts';
import { ACCENT } from '../../config/theme.ts';
import { Button } from '../ui/Button.tsx';
import { styles as s } from '../../styles/common.styles.ts';

/**
 * Render completion history and forward habit actions to the feature hook.
 */
export function HabitList({ vm }: HabitListProps) {
  return (
    <>
      {vm.store.value.map((h) => (
        <View key={h.id} style={s.card}>
          <Text style={s.section}>{h.title}</Text>
          <Text style={s.muted}>{h.goal}</Text>
          <View style={[s.row, { justifyContent: 'space-between' }]}>
            {vm.week.map((d) => (
              <Text
                key={d.key}
                accessibilityLabel={`${d.key}: ${h.days.includes(d.key) ? 'completado' : 'pendiente'}`}
                style={{ fontSize: 24, color: h.days.includes(d.key) ? ACCENT : '#cdd0e1' }}
              >
                {h.days.includes(d.key) ? '●' : '○'}
              </Text>
            ))}
          </View>
          <Button
            label={h.days.includes(vm.today) ? '✓ Completado hoy' : 'Marcar como hecho'}
            active={h.days.includes(vm.today)}
            disabled={!vm.store.ready}
            onPress={() => vm.toggle(h.id)}
          />
          <Button
            label="Eliminar hábito"
            disabled={!vm.store.ready}
            onPress={() => vm.remove(h.id)}
          />
        </View>
      ))}
    </>
  );
}
