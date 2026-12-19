// food.js — posició del menjar. Lògica pura, sense DOM ni canvas.
export class Food {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.position = { x: 0, y: 0 };
  }

  respawn(occupiedCells = []) {
    let newPos;
    do {
      newPos = {
        x: Math.floor(Math.random() * this.cols),
        y: Math.floor(Math.random() * this.rows),
      };
    } while (occupiedCells.some((c) => c.x === newPos.x && c.y === newPos.y));
    this.position = newPos;
  }
}
