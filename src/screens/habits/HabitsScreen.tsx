import { Text, TextInput, View } from 'react-native';
import { useHabits } from '../../hooks/habits/use-habits.ts';
import { HabitList } from '../../components/habits/HabitList.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { Shell } from '../../components/ui/Shell.tsx';
import { ACCENT } from '../../config/theme.ts';
import { styles as s } from '../../styles/common.styles.ts';

/**
 * Compose habit progress, the week strip and the independent habit list.
 */
export default function HabitsScreen() {
  const vm = useHabits();
  return (
    <Shell
      eyebrow="BLOOM / HÁBITOS"
      title={'Pequeños rituales.\nGrandes cambios.'}
      subtitle="No necesitas hacerlo perfecto. Solo volver a empezar."
    >
      <View style={s.card}>
        <Text style={s.muted}>TU PROGRESO DE HOY</Text>
        <Text style={s.large}>
          {vm.done} de {vm.store.value.length}
        </Text>
        <View style={s.bar}>
          <View
            style={[
              s.fill,
              { width: `${vm.store.value.length ? (vm.done / vm.store.value.length) * 100 : 0}%` },
            ]}
          />
        </View>
        <Text style={s.muted}>
          {vm.done === vm.store.value.length && vm.store.value.length
            ? 'Lo lograste. Disfruta tu progreso.'
            : 'Cada pequeño esfuerzo cuenta.'}
        </Text>
      </View>
      <Text style={s.section}>Los últimos 7 días</Text>
      <View style={[s.row, { justifyContent: 'space-between' }]}>
        {vm.week.map((d) => (
          <View key={d.key} style={{ alignItems: 'center', gap: 8 }}>
            <Text style={s.muted}>{d.label}</Text>
            <View style={[s.badge, d.key === vm.today && { backgroundColor: ACCENT }]}>
              <Text style={[s.badgeText, d.key === vm.today && { color: '#fff' }]}>{d.day}</Text>
            </View>
          </View>
        ))}
      </View>
      {vm.store.status === 'loading' && <Text style={s.muted}>Cargando hábitos…</Text>}
      {!!vm.store.error && <Text accessibilityRole="alert">{vm.store.error}</Text>}
      {vm.store.status === 'error' && (
        <Button label="Restablecer hábitos" onPress={vm.store.reset} />
      )}
      <HabitList vm={vm} />
      <Text style={s.section}>Un nuevo comienzo</Text>
      <TextInput
        style={s.input}
        accessibilityLabel="Nombre del hábito"
        placeholder="Ej. Meditar 5 minutos"
        maxLength={60}
        value={vm.title}
        onChangeText={vm.setTitle}
      />
      <Button
        label="+ Crear hábito"
        active
        disabled={!vm.store.ready || !vm.title.trim()}
        onPress={vm.add}
      />
    </Shell>
  );
}
