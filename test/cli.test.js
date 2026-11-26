'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { exercises } = require('../data/exercises');

test('CLI can select every exercise and calculate repeatedly in one session', () => {
  const answers = exercises.flatMap((exercise, index) => [
    String(index + 1),
    '1',
    '70',
    '30',
    index === exercises.length - 1 ? 'n' : 'y',
  ]);
  const result = spawnSync(process.execPath, ['src/cli.js'], {
    cwd: path.resolve(__dirname, '..'),
    encoding: 'utf8',
    input: `${answers.join('\n')}\n`,
    maxBuffer: 4 * 1024 * 1024,
    timeout: 30000,
  });

  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal((result.stdout.match(/Workout estimate/g) || []).length, 61);

  for (const exercise of exercises) {
    assert.ok(result.stdout.includes(`Exercise: ${exercise.name}`));
  }
});

test('CLI retries invalid exercise, option, weight, and duration inputs', () => {
  const result = spawnSync(process.execPath, ['src/cli.js'], {
    cwd: path.resolve(__dirname, '..'),
    encoding: 'utf8',
    input: ['62', '1', '99', '1', '0', '70', 'not a number', '30', 'n'].join('\n') + '\n',
    maxBuffer: 1024 * 1024,
    timeout: 30000,
  });

  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /whole number from 1 to 61 for the exercise/);
  assert.match(result.stdout, /whole number from 1 to 2 for the MET option/);
  assert.match(result.stdout, /number greater than zero for body weight/);
  assert.match(result.stdout, /number greater than zero for duration/);
  assert.match(result.stdout, /Estimated calories: 139\.65 kcal/);
});
