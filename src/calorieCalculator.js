'use strict';

function validatePositiveNumber(name, value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${name} must be a finite number.`);
  }

  if (value <= 0) {
    throw new RangeError(`${name} must be greater than zero.`);
  }
}

function calculateCalories(input) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('Input must be an object containing metValue, weightKg, and durationMinutes.');
  }

  const { metValue, weightKg, durationMinutes } = input;

  validatePositiveNumber('metValue', metValue);
  validatePositiveNumber('weightKg', weightKg);
  validatePositiveNumber('durationMinutes', durationMinutes);

  return (metValue * 3.5 * weightKg / 200) * durationMinutes;
}

module.exports = { calculateCalories };
