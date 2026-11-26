'use strict';

const readline = require('node:readline');
const { exercises } = require('../data/exercises');
const { calculateWorkout } = require('./workoutCalorieModel');

async function askQuestion(rl, answers, prompt) {
  rl.output.write(prompt);
  const answer = await answers.next();
  return answer.done ? null : answer.value;
}

async function askForSelection(rl, answers, prompt, itemCount, label) {
  while (true) {
    const answer = await askQuestion(rl, answers, prompt);
    if (answer === null) {
      return null;
    }

    const selection = Number(answer.trim());
    if (Number.isInteger(selection) && selection >= 1 && selection <= itemCount) {
      return selection - 1;
    }

    console.log(`Please enter a whole number from 1 to ${itemCount} for ${label}.`);
  }
}

async function askForPositiveNumber(rl, answers, prompt, label) {
  while (true) {
    const answer = await askQuestion(rl, answers, prompt);
    if (answer === null) {
      return null;
    }

    const value = Number(answer.trim());
    if (answer.trim() !== '' && Number.isFinite(value) && value > 0) {
      return value;
    }

    console.log(`Please enter a number greater than zero for ${label}.`);
  }
}

function displayExercises() {
  console.log('\nAvailable exercises:');
  exercises.forEach((exercise, index) => {
    console.log(`${index + 1}. ${exercise.name} [ID ${exercise.exerciseId}] (${exercise.category})`);
  });
}

function displayOptions(exercise) {
  console.log(`\nMET options for ${exercise.name}:`);
  exercise.options.forEach((option, index) => {
    console.log(
      `${index + 1}. ${option.intensity} - ${option.metValue} MET` +
      ` [${option.activityCode}; ${option.mappingType}]: ${option.conditions}`,
    );
    if (option.mappingNote) {
      console.log(`   ${option.mappingNote}`);
    }
  });
}

function displayResult(result, option) {
  console.log('\nWorkout estimate');
  console.log(`Exercise: ${result.exerciseName}`);
  console.log(`Exercise ID: ${result.exerciseId}`);
  console.log(`Category: ${result.category}`);
  console.log(`Target muscle: ${result.targetMuscle}`);
  console.log(`Equipment: ${result.equipment}`);
  console.log(`Difficulty: ${result.difficulty}`);
  console.log(`Goal: ${result.goal}`);
  console.log(`Intensity: ${result.intensity}`);
  console.log(`Option ID: ${result.optionId}`);
  console.log(`Activity conditions: ${result.conditions}`);
  console.log(`Compendium activity code: ${option.activityCode}`);
  console.log(`MET value: ${result.metValue}`);
  console.log(`MET mapping: ${result.mappingType} - ${result.mappingNote}`);
  console.log(`Source: ${result.sourceUrl}`);
  console.log(`Body weight: ${result.weightKg} kg`);
  console.log(`Duration: ${result.durationMinutes} minutes`);
  console.log(`Estimated calories: ${result.estimatedCaloriesKcal.toFixed(2)} kcal`);
  console.log('This is an estimate; actual energy use varies by person and activity conditions.');
}

async function runCli() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answers = rl[Symbol.asyncIterator]();

  console.log('AlphaFit Calorie Burner');
  console.log('Select an exercise and activity option to estimate workout calories.');

  try {
    let calculateAnother = true;

    while (calculateAnother) {
      displayExercises();
      const exerciseIndex = await askForSelection(
        rl,
        answers,
        '\nChoose an exercise number: ',
        exercises.length,
        'the exercise',
      );
      if (exerciseIndex === null) {
        break;
      }

      const exercise = exercises[exerciseIndex];
      displayOptions(exercise);
      const optionIndex = await askForSelection(
        rl,
        answers,
        '\nChoose an option number: ',
        exercise.options.length,
        'the MET option',
      );
      if (optionIndex === null) {
        break;
      }

      const weightKg = await askForPositiveNumber(
        rl,
        answers,
        'Body weight in kg: ',
        'body weight',
      );
      if (weightKg === null) {
        break;
      }

      const durationMinutes = await askForPositiveNumber(
        rl,
        answers,
        'Workout duration in minutes: ',
        'duration',
      );
      if (durationMinutes === null) {
        break;
      }

      const option = exercise.options[optionIndex];
      const result = calculateWorkout({
        exerciseId: exercise.exerciseId,
        optionId: option.optionId,
        weightKg,
        durationMinutes,
      });

      displayResult(result, option);

      const again = await askQuestion(rl, answers, '\nCalculate another workout? (y/n): ');
      if (again === null) {
        break;
      }

      if (/^(n|no)$/i.test(again.trim())) {
        calculateAnother = false;
      } else if (!/^(y|yes)$/i.test(again.trim())) {
        console.log('Please answer yes or no.');
        calculateAnother = await askToContinue(rl, answers);
      }
    }

    console.log('\nThanks for using AlphaFit Calorie Burner.');
  } finally {
    rl.close();
  }
}

async function askToContinue(rl, answers) {
  while (true) {
    const answer = await askQuestion(rl, answers, 'Calculate another workout? (y/n): ');
    if (answer === null) {
      return false;
    }

    if (/^(y|yes)$/i.test(answer.trim())) {
      return true;
    }

    if (/^(n|no)$/i.test(answer.trim())) {
      return false;
    }

    console.log('Please answer yes or no.');
  }
}

if (require.main === module) {
  runCli().catch((error) => {
    console.error('Unable to run the calorie calculator:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { runCli };
