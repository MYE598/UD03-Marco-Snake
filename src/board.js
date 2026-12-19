// board.js — representa el tauler de joc i el seu dibuix en el <canvas>
export class Board {
  constructor(canvas, cols, rows, cellSize) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cols = cols;
    this.rows = rows;
    this.cellSize = cellSize;
    canvas.width = cols * cellSize;
    canvas.height = rows * cellSize;
  }

  clear() {
    this.ctx.fillStyle = '#111827';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawCell(x, y, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(
      x * this.cellSize,
      y * this.cellSize,
      this.cellSize - 1,
      this.cellSize - 1
    );
  }

  // Lògica pura, sense dependència del DOM — fàcil de provar en UD06
  isOutOfBounds(pos) {
    return pos.x < 0 || pos.x >= this.cols || pos.y < 0 || pos.y >= this.rows;
  }
}
