// snake.js — estat i moviment de la serp. Lògica pura, sense DOM ni canvas.
export class Snake {
  constructor(startX, startY) {
    this.body = [{ x: startX, y: startY }];
    this.direction = { x: 1, y: 0 };
    this.nextDirection = { x: 1, y: 0 };
    this.growPending = 0;
  }

  setDirection(dx, dy) {
    // evita que la serp gire 180° sobre si mateixa
    if (dx === -this.direction.x && dy === -this.direction.y) return;
    this.nextDirection = { x: dx, y: dy };
  }

  move() {
    this.direction = this.nextDirection;
    const head = this.getHead();
    const newHead = { x: head.x + this.direction.x, y: head.y + this.direction.y };
    this.body.unshift(newHead);

    if (this.growPending > 0) {
      this.growPending--;
    } else {
      this.body.pop();
    }
  }

  grow(amount = 1) {
    this.growPending += amount;
  }

  getHead() {
    return this.body[0];
  }

  checkSelfCollision() {
    const [head, ...rest] = this.body;
    return rest.some((seg) => seg.x === head.x && seg.y === head.y);
  }
}
