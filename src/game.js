// game.js — orquestra Board, Snake i Food: el bucle de joc i l'estat general.
import { Board } from './board.js';
import { Snake } from './snake.js';
import { Food } from './food.js';

export const COLS = 25;
export const ROWS = 25;
export const CELL_SIZE = 20;
export const TICK_MS = 120;

export class Game {
  constructor(canvas, scoreEl) {
    this.board = new Board(canvas, COLS, ROWS, CELL_SIZE);
    this.scoreEl = scoreEl;
    this.reset();
  }

  reset() {
    this.snake = new Snake(Math.floor(COLS / 2), Math.floor(ROWS / 2));
    this.food = new Food(COLS, ROWS);
    this.food.respawn(this.snake.body);
    this.score = 0;
    this.state = 'PLAYING';
    this.updateScore();
  }

  updateScore() {
    if (this.scoreEl) this.scoreEl.textContent = `Puntuació: ${this.score}`;
  }

  checkFoodCollision() {
    const head = this.snake.getHead();
    return head.x === this.food.position.x && head.y === this.food.position.y;
  }

  tick() {
    if (this.state !== 'PLAYING') return;

    this.snake.move();

    if (this.board.isOutOfBounds(this.snake.getHead()) || this.snake.checkSelfCollision()) {
      this.state = 'GAME_OVER';
      this.draw();
      return;
    }

    if (this.checkFoodCollision()) {
      this.snake.grow();
      this.score += 10;
      this.updateScore();
      this.food.respawn(this.snake.body);
    }

    this.draw();
  }

  draw() {
    this.board.clear();
    this.snake.body.forEach((seg, i) => {
      this.board.drawCell(seg.x, seg.y, i === 0 ? '#4ade80' : '#22c55e');
    });
    this.board.drawCell(this.food.position.x, this.food.position.y, '#ef4444');

    if (this.state === 'GAME_OVER') {
      const ctx = this.board.ctx;
      ctx.fillStyle = 'white';
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER — prem espai', this.board.canvas.width / 2, this.board.canvas.height / 2);
    }
  }

  start() {
    this.loop = setInterval(() => this.tick(), TICK_MS);
  }

  stop() {
    clearInterval(this.loop);
  }
}
