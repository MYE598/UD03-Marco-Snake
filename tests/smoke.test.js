// smoke.test.js — prova mínima perquè el pipeline de CI (UD03) tinga
// alguna cosa real a executar. Les proves de veritat sobre la lògica
// del joc (col·lisions, creixement, puntuació) es fan en UD06.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Snake } from '../src/snake.js';

test('la serp comença amb un sol segment en la posició inicial', () => {
  const snake = new Snake(5, 5);
  assert.deepEqual(snake.body, [{ x: 5, y: 5 }]);
});
