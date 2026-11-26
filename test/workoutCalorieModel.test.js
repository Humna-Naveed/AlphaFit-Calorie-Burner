'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { exercises } = require('../data/exercises');
const { calculateWorkout } = require('../src/workoutCalorieModel');

test('all 61 exercise records preserve the exact names and table metadata', () => {
  const expectedRows = [
    ['Push Ups', 'Chest', 'Chest, Triceps', 'No Equipment', 'Beginner', 'Strength, Muscle Gain'],
    ['Incline Push Ups', 'Chest', 'Chest, Triceps', 'No Equipment', 'Beginner', 'Strength, Muscle Gain'],
    ['Dumbbell Bench Press', 'Chest', 'Chest, Triceps', 'Dumbbells', 'Beginner', 'Muscle Gain, Strength'],
    ['Barbell Bench Press', 'Chest', 'Chest, Triceps', 'Barbell', 'Intermediate', 'Muscle Gain, Strength'],
    ['Incline Dumbbell Press', 'Chest', 'Upper Chest, Triceps', 'Dumbbells', 'Intermediate', 'Muscle Gain'],
    ['Dumbbell Fly', 'Chest', 'Chest', 'Dumbbells', 'Intermediate', 'Muscle Gain'],
    ['Cable Fly', 'Chest', 'Chest', 'Cable Machine', 'Beginner', 'Muscle Gain'],
    ['Chest Dips', 'Chest', 'Lower Chest, Triceps', 'Bodyweight', 'Intermediate', 'Strength, Muscle Gain'],
    ['Lat Pulldown', 'Back', 'Lats, Upper Back', 'Machine', 'Beginner', 'Muscle Gain, Strength'],
    ['Assisted Pull Ups', 'Back', 'Lats, Upper Back', 'Machine', 'Beginner', 'Strength'],
    ['Pull Ups', 'Back', 'Lats, Upper Back', 'Bodyweight', 'Intermediate', 'Strength, Muscle Gain'],
    ['Seated Cable Row', 'Back', 'Middle Back, Lats', 'Cable Machine', 'Beginner', 'Muscle Gain'],
    ['One Arm Dumbbell Row', 'Back', 'Lats, Upper Back', 'Dumbbells', 'Beginner', 'Strength, Muscle Gain'],
    ['Barbell Row', 'Back', 'Upper Back, Lats', 'Barbell', 'Intermediate', 'Strength, Muscle Gain'],
    ['Straight Arm Pulldown', 'Back', 'Lats', 'Cable Machine', 'Beginner', 'Muscle Gain'],
    ['Back Extension', 'Back', 'Lower Back, Glutes', 'Bodyweight', 'Beginner', 'Strength'],
    ['Bodyweight Squat', 'Legs', 'Quadriceps, Glutes', 'No Equipment', 'Beginner', 'Strength, Muscle Gain'],
    ['Goblet Squat', 'Legs', 'Quadriceps, Glutes', 'Dumbbells', 'Beginner', 'Strength, Muscle Gain'],
    ['Barbell Squat', 'Legs', 'Quadriceps, Glutes', 'Barbell', 'Intermediate', 'Strength, Muscle Gain'],
    ['Leg Press', 'Legs', 'Quadriceps, Glutes', 'Machine', 'Beginner', 'Strength, Muscle Gain'],
    ['Walking Lunges', 'Legs', 'Quadriceps, Glutes', 'No Equipment', 'Beginner', 'Strength, Muscle Gain'],
    ['Bulgarian Split Squat', 'Legs', 'Quadriceps, Glutes', 'Dumbbells', 'Intermediate', 'Strength, Muscle Gain'],
    ['Step Ups', 'Legs', 'Quadriceps, Glutes', 'No Equipment', 'Beginner', 'Strength'],
    ['Leg Extension', 'Legs', 'Quadriceps', 'Machine', 'Beginner', 'Muscle Gain'],
    ['Leg Curl', 'Legs', 'Hamstrings', 'Machine', 'Beginner', 'Muscle Gain'],
    ['Romanian Deadlift', 'Legs', 'Hamstrings, Glutes', 'Dumbbells', 'Intermediate', 'Strength, Muscle Gain'],
    ['Calf Raises', 'Legs', 'Calves', 'No Equipment', 'Beginner', 'Strength, Muscle Gain'],
    ['Dumbbell Shoulder Press', 'Shoulders', 'Shoulders, Triceps', 'Dumbbells', 'Beginner', 'Strength, Muscle Gain'],
    ['Overhead Press', 'Shoulders', 'Shoulders, Triceps', 'Barbell', 'Beginner', 'Strength, Muscle Gain'],
    ['Lateral Raise', 'Shoulders', 'Side Delts', 'Dumbbells', 'Beginner', 'Muscle Gain'],
    ['Front Raise', 'Shoulders', 'Front Delts', 'Dumbbells', 'Beginner', 'Muscle Gain'],
    ['Rear Delt Fly', 'Shoulders', 'Rear Delts', 'Dumbbells', 'Beginner', 'Muscle Gain'],
    ['Face Pull', 'Shoulders', 'Rear Delts, Upper Back', 'Cable Machine', 'Beginner', 'Muscle Gain, Strength'],
    ['Dumbbell Bicep Curl', 'Arms', 'Biceps', 'Dumbbells', 'Beginner', 'Muscle Gain'],
    ['Barbell Curl', 'Arms', 'Biceps', 'Barbell', 'Beginner', 'Strength, Muscle Gain'],
    ['Hammer Curl', 'Arms', 'Biceps, Forearms', 'Dumbbells', 'Beginner', 'Strength, Muscle Gain'],
    ['Concentration Curl', 'Arms', 'Biceps', 'Dumbbells', 'Beginner', 'Muscle Gain'],
    ['Tricep Pushdown', 'Arms', 'Triceps', 'Cable Machine', 'Beginner', 'Muscle Gain'],
    ['Overhead Tricep Extension', 'Arms', 'Triceps', 'Dumbbells', 'Beginner', 'Muscle Gain'],
    ['Close Grip Push Ups', 'Arms', 'Triceps, Chest', 'No Equipment', 'Beginner', 'Strength, Muscle Gain'],
    ['Bench Dips', 'Arms', 'Triceps', 'Bodyweight', 'Beginner', 'Strength, Muscle Gain'],
    ['Plank', 'Abs', 'Core', 'No Equipment', 'Beginner', 'Core Strength'],
    ['Side Plank', 'Abs', 'Obliques, Core', 'No Equipment', 'Beginner', 'Core Strength'],
    ['Crunches', 'Abs', 'Abs', 'No Equipment', 'Beginner', 'Core Strength'],
    ['Bicycle Crunches', 'Abs', 'Abs, Obliques', 'No Equipment', 'Beginner', 'Core Strength'],
    ['Leg Raises', 'Abs', 'Lower Abs', 'No Equipment', 'Intermediate', 'Core Strength'],
    ['Mountain Climbers', 'Abs', 'Core, Shoulders', 'No Equipment', 'Beginner', 'Core Strength, Fat Loss'],
    ['Dead Bug', 'Abs', 'Core', 'No Equipment', 'Beginner', 'Core Strength'],
    ['Reverse Crunch', 'Abs', 'Lower Abs', 'No Equipment', 'Beginner', 'Core Strength'],
    ['Jumping Jacks', 'Cardio', 'Full Body', 'No Equipment', 'Beginner', 'Fat Loss, Endurance'],
    ['High Knees', 'Cardio', 'Full Body', 'No Equipment', 'Beginner', 'Fat Loss, Endurance'],
    ['Butt Kicks', 'Cardio', 'Hamstrings, Full Body', 'No Equipment', 'Beginner', 'Endurance, Fat Loss'],
    ['Burpee', 'Cardio', 'Full Body', 'No Equipment', 'Intermediate', 'Fat Loss, Endurance'],
    ['Jump Squat', 'Cardio', 'Quadriceps, Glutes', 'No Equipment', 'Intermediate', 'Fat Loss'],
    ['Skater Jumps', 'Cardio', 'Quadriceps, Glutes', 'No Equipment', 'Intermediate', 'Fat Loss, Endurance'],
    ['Jump Rope', 'Cardio', 'Calves, Full Body', 'Jump Rope', 'Beginner', 'Fat Loss, Endurance'],
    ['Shadow Boxing', 'Cardio', 'Shoulders, Full Body', 'No Equipment', 'Beginner', 'Endurance, Fat Loss'],
    ['Kettlebell Swing', 'Cardio', 'Glutes, Hamstrings', 'Kettlebell', 'Intermediate', 'Fat Loss, Strength'],
    ['Cat-Cow Stretch', 'Flexibility', 'Spine, Core', 'No Equipment', 'Beginner', 'Flexibility, Recovery'],
    ["Child's Pose", 'Flexibility', 'Lower Back, Hips', 'No Equipment', 'Beginner', 'Flexibility, Recovery'],
    ['Hamstring Stretch', 'Flexibility', 'Hamstrings', 'No Equipment', 'Beginner', 'Flexibility, Recovery'],
  ];

  assert.equal(exercises.length, 61);
  assert.deepEqual(
    exercises.map((exercise) => [
      exercise.name,
      exercise.category,
      exercise.targetMuscle,
      exercise.equipment,
      exercise.difficulty,
      exercise.goal,
    ]),
    expectedRows,
  );

  for (const [index, exercise] of exercises.entries()) {
    assert.equal(exercise.exerciseId, String(index + 1));
    assert.ok(exercise.category);
    assert.ok(exercise.targetMuscle);
    assert.ok(exercise.equipment);
    assert.ok(exercise.difficulty);
    assert.ok(exercise.goal);
  }
});

test('all exercise and MET option IDs are unique and usable options have documented positive MET values', () => {
  const exerciseIds = exercises.map((exercise) => exercise.exerciseId);
  assert.equal(new Set(exerciseIds).size, exerciseIds.length);

  const allOptionIds = exercises.flatMap((exercise) => exercise.options.map((option) => option.optionId));
  assert.equal(new Set(allOptionIds).size, allOptionIds.length);

  for (const exercise of exercises) {
    assert.equal(exercise.metStatus, 'available');
    assert.ok(exercise.options.length > 0);

    const optionIds = exercise.options.map((option) => option.optionId);
    assert.equal(new Set(optionIds).size, optionIds.length);

    for (const option of exercise.options) {
      assert.ok(['light', 'moderate', 'vigorous'].includes(option.intensity));
      assert.ok(Number.isFinite(option.metValue) && option.metValue > 0);
      assert.ok(option.activityCode);
      assert.ok(option.conditions);
      assert.ok(['direct', 'approximation'].includes(option.mappingType));
      assert.ok(option.mappingNote);
      assert.ok(option.sourceUrl);
    }
  }
});

for (const exercise of exercises) {
  for (const option of exercise.options) {
    test(`calculates ${exercise.name} at ${option.intensity} intensity`, () => {
      const result = calculateWorkout({
        exerciseId: exercise.exerciseId,
        optionId: option.optionId,
        weightKg: 70,
        durationMinutes: 30,
      });

      assert.equal(result.exerciseId, exercise.exerciseId);
      assert.equal(result.optionId, option.optionId);
      assert.equal(result.exerciseName, exercise.name);
      assert.equal(result.category, exercise.category);
      assert.equal(result.targetMuscle, exercise.targetMuscle);
      assert.equal(result.equipment, exercise.equipment);
      assert.equal(result.difficulty, exercise.difficulty);
      assert.equal(result.goal, exercise.goal);
      assert.equal(result.intensity, option.intensity);
      assert.equal(result.metValue, option.metValue);
      assert.equal(result.activityCode, option.activityCode);
      assert.equal(result.mappingType, option.mappingType);
      assert.equal(result.weightKg, 70);
      assert.equal(result.durationMinutes, 30);
      assert.equal(
        result.estimatedCaloriesKcal,
        (option.metValue * 3.5 * 70 / 200) * 30,
      );
    });
  }
}

test('uses the selected MET with different weights and durations', () => {
  const result = calculateWorkout({
    exerciseId: '1',
    optionId: '1-moderate',
    weightKg: 60,
    durationMinutes: 20,
  });

  assert.equal(result.weightKg, 60);
  assert.equal(result.durationMinutes, 20);
  assert.equal(result.estimatedCaloriesKcal, (3.8 * 3.5 * 60 / 200) * 20);
});

test('rejects an unknown exercise ID', () => {
  assert.throws(
    () => calculateWorkout({
      exerciseId: 'swimming',
      optionId: 'swimming-moderate',
      weightKg: 70,
      durationMinutes: 30,
    }),
    { name: 'RangeError', message: 'Unknown exerciseId: swimming.' },
  );
});

test('rejects an option that is not available for the selected exercise', () => {
  assert.throws(
    () => calculateWorkout({
      exerciseId: '42',
      optionId: '42-vigorous',
      weightKg: 70,
      durationMinutes: 30,
    }),
    { name: 'RangeError', message: 'Unknown optionId "42-vigorous" for Plank.' },
  );
});

test('rejects missing and malformed inputs', () => {
  assert.throws(() => calculateWorkout(), TypeError);
  assert.throws(() => calculateWorkout(null), TypeError);
  assert.throws(() => calculateWorkout({ ...validWorkout, exerciseId: '' }), TypeError);
  assert.throws(() => calculateWorkout({ ...validWorkout, optionId: '' }), TypeError);
});

test('rejects invalid weight and duration', () => {
  assert.throws(() => calculateWorkout({ ...validWorkout, weightKg: 0 }), RangeError);
  assert.throws(() => calculateWorkout({ ...validWorkout, durationMinutes: -1 }), RangeError);
  assert.throws(() => calculateWorkout({ ...validWorkout, weightKg: '70' }), TypeError);
});

test('reports an absent MET value instead of calculating with it', () => {
  const exercise = exercises.find((item) => item.exerciseId === '1');
  const option = exercise.options.find((item) => item.intensity === 'moderate');
  const originalMetValue = option.metValue;

  try {
    delete option.metValue;
    assert.throws(
      () => calculateWorkout({ ...validWorkout }),
      { name: 'Error', message: 'The MET value for Push Ups (moderate) is missing or invalid.' },
    );
  } finally {
    option.metValue = originalMetValue;
  }
});

const validWorkout = {
  exerciseId: '1',
  optionId: '1-moderate',
  weightKg: 70,
  durationMinutes: 30,
};
