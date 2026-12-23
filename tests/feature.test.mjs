import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dayKey, isHabits, lastWeek, toggleHabit } from '../src/services/habits/habit.service.ts';
const habits = [{ id: 'a', title: 'Read', goal: '10 pages', days: ['2026-1-2'] }];
test('local history keys keep their existing unpadded format', () => {
  assert.equal(dayKey(new Date(2026, 0, 2)), '2026-1-2');
  assert.deepEqual(
    lastWeek(new Date(2027, 0, 2)).map((d) => d.key),
    ['2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-1-1', '2027-1-2'],
  );
});
test('completion toggles only the selected habit and date', () => {
  assert.deepEqual(toggleHabit(habits, 'a', '2026-1-2')[0].days, []);
  assert.equal(toggleHabit(habits, 'a', '2026-1-3')[0].days.length, 2);
  assert.equal(habits[0].days.length, 1);
});
test('invalid persisted history is rejected', () => {
  assert.equal(isHabits(habits), true);
  assert.equal(isHabits([{ ...habits[0], days: [1] }]), false);
});
