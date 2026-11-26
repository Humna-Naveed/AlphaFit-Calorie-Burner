'use strict';

const { calculateCalories } = require('./calorieCalculator');
const { exercises } = require('../data/exercises');

function calculateWorkout(input) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('Input must be an object containing exerciseId, optionId, weightKg, and durationMinutes.');
  }

  const { exerciseId, optionId, weightKg, durationMinutes } = input;

  if (typeof exerciseId !== 'string' || exerciseId.trim() === '') {
    throw new TypeError('exerciseId must be a non-empty string.');
  }

  if (typeof optionId !== 'string' || optionId.trim() === '') {
    throw new TypeError('optionId must be a non-empty string.');
  }

  const exercise = exercises.find((item) => item.exerciseId === exerciseId);
  if (!exercise) {
    throw new RangeError(`Unknown exerciseId: ${exerciseId}.`);
  }

  const option = exercise.options.find((item) => item.optionId === optionId);
  if (!option) {
    throw new RangeError(`Unknown optionId "${optionId}" for ${exercise.name}.`);
  }

  if (typeof option.metValue !== 'number' || !Number.isFinite(option.metValue)) {
    throw new Error(`The MET value for ${exercise.name} (${option.intensity}) is missing or invalid.`);
  }

  const estimatedCaloriesKcal = calculateCalories({
    metValue: option.metValue,
    weightKg,
    durationMinutes,
  });

  return {
    exerciseId: exercise.exerciseId,
    optionId: option.optionId,
    exerciseName: exercise.name,
    category: exercise.category,
    targetMuscle: exercise.targetMuscle,
    equipment: exercise.equipment,
    difficulty: exercise.difficulty,
    goal: exercise.goal,
    intensity: option.intensity,
    metValue: option.metValue,
    activityCode: option.activityCode,
    conditions: option.conditions,
    mappingType: option.mappingType,
    mappingNote: option.mappingNote,
    sourceUrl: option.sourceUrl,
    durationMinutes,
    weightKg,
    estimatedCaloriesKcal,
  };
}

module.exports = { calculateWorkout };
