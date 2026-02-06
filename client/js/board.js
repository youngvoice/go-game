class GoBoard {
    constructor(canvasId, size = 19) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.size = size;
        this.padding = 30;
        this.boardState = Array(size).fill().map(() => Array(size).fill(null));
        
        // Calculate cell size based on canvas width/height
        // Assumes square canvas
        this.width = this.canvas.width;
        this.cellSize = (this.width - 2 * this.padding) / (this.size - 1);
        
        this.draw();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw grid
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 1;
        
        for (let i = 0; i < this.size; i++) {
            // Horizontal lines
            this.ctx.beginPath();
            this.ctx.moveTo(this.padding, this.padding + i * this.cellSize);
            this.ctx.lineTo(this.width - this.padding, this.padding + i * this.cellSize);
            this.ctx.stroke();
            
            // Vertical lines
            this.ctx.beginPath();
            this.ctx.moveTo(this.padding + i * this.cellSize, this.padding);
            this.ctx.lineTo(this.padding + i * this.cellSize, this.width - this.padding);
            this.ctx.stroke();
        }
        
        // Draw star points (hoshi) for 19x19
        if (this.size === 19) {
            const stars = [3, 9, 15];
            this.ctx.fillStyle = '#000';
            for (let r of stars) {
                for (let c of stars) {
                    this.ctx.beginPath();
                    this.ctx.arc(
                        this.padding + r * this.cellSize, 
                        this.padding + c * this.cellSize, 
                        3, 0, 2 * Math.PI
                    );
                    this.ctx.fill();
                }
            }
        }

        // Draw stones
        for (let x = 0; x < this.size; x++) {
            for (let y = 0; y < this.size; y++) {
                if (this.boardState[x][y]) {
                    this.drawStone(x, y, this.boardState[x][y]);
                }
            }
        }
    }

    drawStone(x, y, color) {
        const cx = this.padding + x * this.cellSize;
        const cy = this.padding + y * this.cellSize; // Go coordinates are often (x, y) = (col, row) or (row, col)
        // Note: In boardState I'm using [x][y] where x corresponds to graphical x (column) and y to graphical y (row)
        
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, this.cellSize / 2 - 2, 0, 2 * Math.PI);
        
        if (color === 'black') {
            const grad = this.ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, 15);
            grad.addColorStop(0, '#555');
            grad.addColorStop(1, '#000');
            this.ctx.fillStyle = grad;
        } else {
            const grad = this.ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, 15);
            grad.addColorStop(0, '#fff');
            grad.addColorStop(1, '#ddd');
            this.ctx.fillStyle = grad;
        }
        
        this.ctx.fill();
        // this.ctx.stroke(); // Optional outline for white
    }

    placeStone(x, y, color) {
        if (x >= 0 && x < this.size && y >= 0 && y < this.size) {
            this.boardState[x][y] = color;
            this.draw();
            return true;
        }
        return false;
    }

    clear() {
        this.boardState = Array(this.size).fill().map(() => Array(this.size).fill(null));
        this.draw();
    }

    getCoordAt(px, py) {
        const x = Math.round((px - this.padding) / this.cellSize);
        const y = Math.round((py - this.padding) / this.cellSize);
        
        if (x >= 0 && x < this.size && y >= 0 && y < this.size) {
            return { x, y };
        }
        return null;
    }
}
