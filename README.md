# AlphaFit Calorie Burner

A small Node.js module for estimating workout calories from a locally stored
exercise MET option, the user's weight, and workout duration. It does not
connect to Supabase, detect poses, or predict calories with a machine-learning
model.

## Formula

The calculator uses the standard MET-based estimate:

```text
calories (kcal) = MET × 3.5 × weight (kg) ÷ 200 × duration (minutes)
```

MET values in the local dataset are drawn from the 2024 Adult Compendium of
Physical Activities. Each option includes its Compendium activity code and
conditions so the estimate's context is visible. Every entry states whether
its mapping is direct or an approximation and explains the relationship.
Several Compendium activities describe a general workout type rather than a
specific movement; those values are explicitly marked as approximations and
should not be interpreted as exact exercise-specific measurements.

MET is an estimate: pace, load, technique, rest periods, and individual
characteristics affect actual energy use. The dataset does not claim one
universally exact MET value for an exercise. Intensity labels describe the
selected activity conditions and are not personalized effort or medical
guidance. The result is returned without rounding so the calling application
can choose how to display it.

The cited Compendium pages are:

- [Walking](https://pacompendium.com/walking/)
- [Running](https://pacompendium.com/running/)
- [Bicycling](https://pacompendium.com/bicycling/)
- [Conditioning exercise](https://pacompendium.com/conditioning-exercise/)
- [Sports](https://pacompendium.com/sports/)

Citation: Herrmann SD et al. *2024 Adult Compendium of Physical Activities: A
third update of the energy costs of human activities.* Journal of Sport and
Health Science. 2024;13(1):6-12.

## Local exercise dataset

`data/exercises.js` contains the 61 exercises and the metadata supplied for
each one: numeric exercise ID (stored as a string), name, category, target
muscle, equipment, difficulty, and goal. Each exercise has one or more
selectable options with unique IDs. An option includes a positive MET value,
intensity, Compendium activity code, activity conditions, source link, and a
direct-or-approximation note.

For general weight exercises and movement variations without a specific
Compendium entry, the closest supported general resistance, calisthenics,
stretching, or aerobic activity is used and labeled as an approximation.
Examples include individual dumbbell or machine lifts mapped to general
resistance-training entries, and high knees mapped to general aerobic
exercise. Shadow boxing uses the Compendium's simulated boxing-round activity.
These mappings do not claim that the exercise name itself has a distinct
published MET value. The calorie result is only as specific as the selected
activity match and conditions.

All 61 records currently have documented activity matches and can be
calculated. If future source review finds a movement without a defensible
match, it should be marked as needing review rather than assigned a guessed
MET.

## Requirements

- Node.js 18 or newer

## Run the tests

From this directory, run:

```sh
npm test
```

The tests use Node.js's built-in test runner, so no additional packages are
needed.

## Use the calculator

```js
const { calculateCalories } = require('./src/calorieCalculator');

const calories = calculateCalories({
  metValue: 8,
  weightKg: 70,
  durationMinutes: 30,
});

console.log(calories); // 294
```

All three inputs must be finite numbers greater than zero. Invalid types and
non-finite numbers raise a `TypeError`; zero or negative numbers raise a
`RangeError`.

## Run the interactive terminal application

From this directory, run:

```sh
npm start
```

Choose an exercise and one of its listed MET options, then enter body weight
in kilograms and workout duration in minutes. The application displays the
selected activity details and estimated calories, and lets you calculate
another workout in the same session. Enter a positive number for weight and
duration. Invalid menu selections and numeric inputs are rejected with a
helpful prompt.

## Calculate a workout from the local dataset

```js
const { calculateWorkout } = require('./src/workoutCalorieModel');

const workout = calculateWorkout({
  exerciseId: 'walking',
  optionId: 'walking-moderate',
  weightKg: 70,
  durationMinutes: 30,
});

console.log(workout.estimatedCaloriesKcal);
```

The model looks up the exercise and the exact option ID in the dataset, then
calls the MET calculator. Selecting an option ID is important because one
intensity label can contain multiple speeds or conditions. Unknown exercise
IDs or unavailable options raise a `RangeError`. Missing or invalid MET data
raises an error instead of silently substituting a value. Weight and duration
use the calculator's positive finite-number validation.

## Project structure

```text
data/
  exercises.js
src/
  calorieCalculator.js
  cli.js
  workoutCalorieModel.js
test/
  cli.test.js
  calorieCalculator.test.js
  workoutCalorieModel.test.js
package.json
README.md
```
