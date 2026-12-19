// main.js — connecta el Game amb el DOM real (canvas i teclat)
import { Game } from './game.js';

const canvas = document.getElementById('board');
const scoreEl = document.getElementById('score');
const game = new Game(canvas, scoreEl);
game.draw();
game.start();

window.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      game.snake.setDirection(0, -1);
      break;
    case 'ArrowDown':
      game.snake.setDirection(0, 1);
      break;
    case 'ArrowLeft':
      game.snake.setDirection(-1, 0);
      break;
    case 'ArrowRight':
      game.snake.setDirection(1, 0);
      break;
    case ' ':
      if (game.state === 'GAME_OVER') game.reset();
      break;
  }
});
