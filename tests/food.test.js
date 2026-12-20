import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Food } from '../src/food.js';

test('El menjar apareix en una casella lliure', () => {
    const food = new Food(2, 2);

    const ocupades = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 1 }
    ];

    food.respawn(ocupades);

    assert.deepEqual(food.position, { x: 1, y: 1 });
});