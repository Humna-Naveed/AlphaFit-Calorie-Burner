'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateCalories } = require('../src/calorieCalculator');

test('calculates calories using the MET formula', () => {
  assert.equal(
    calculateCalories({ metValue: 8, weightKg: 70, durationMinutes: 30 }),
    294,
  );
});

test('calculates calories for a different workout', () => {
  assert.equal(
    calculateCalories({ metValue: 6, weightKg: 80, durationMinutes: 45 }),
    378,
  );
});

test('rejects a missing input object', () => {
  assert.throws(() => calculateCalories(), {
    name: 'TypeError',
    message: 'Input must be an object containing metValue, weightKg, and durationMinutes.',
  });
});

test('rejects null and non-object input', () => {
  assert.throws(() => calculateCalories(null), TypeError);
  assert.throws(() => calculateCalories('workout'), TypeError);
});

for (const field of ['metValue', 'weightKg', 'durationMinutes']) {
  test(`rejects a missing ${field}`, () => {
    const input = { metValue: 8, weightKg: 70, durationMinutes: 30 };
    delete input[field];
    assert.throws(() => calculateCalories(input), {
      name: 'TypeError',
      message: `${field} must be a finite number.`,
    });
  });

  test(`rejects non-finite or non-numeric ${field}`, () => {
    for (const value of ['8', NaN, Infinity]) {
      assert.throws(
        () => calculateCalories({ metValue: 8, weightKg: 70, durationMinutes: 30, [field]: value }),
        { name: 'TypeError', message: `${field} must be a finite number.` },
      );
    }
  });

  test(`rejects zero or negative ${field}`, () => {
    for (const value of [0, -1]) {
      assert.throws(
        () => calculateCalories({ metValue: 8, weightKg: 70, durationMinutes: 30, [field]: value }),
        { name: 'RangeError', message: `${field} must be greater than zero.` },
      );
    }
  });
}
