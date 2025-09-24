class GobangGame {
    constructor() {
        this.boardSize = 15;
        this.cellSize = 35;
        this.padding = 25; // 棋盘边距
        this.board = [];
        this.currentPlayer = 1; // 1: 玩家(黑棋), 2: AI/玩家2(白棋)
        this.gameOver = false;
        this.gameMode = 'pve'; // 'pvp' 或 'pve'
        this.difficulty = 'medium'; // 'easy', 'medium', 'hard'
        this.isPlayerTurn = true;
        
        // UI 元素
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentPlayerSpan = document.getElementById('current-player');
        this.gameStatusSpan = document.getElementById('game-status');
        this.resetBtn = document.getElementById('resetBtn');
        this.gameModeSelect = document.getElementById('gameMode');
        this.difficultySelect = document.getElementById('difficulty');
        this.difficultySection = document.getElementById('difficultySection');
        this.hoverPos = { x: -1, y: -1 };
        
        this.initGame();
        this.setupEventListeners();
    }

    initGame() {
        // 初始化棋盘数组
        this.board = [];
        for (let i = 0; i < this.boardSize; i++) {
            this.board[i] = new Array(this.boardSize).fill(0);
        }
        
        this.currentPlayer = 1;
        this.gameOver = false;
        this.isPlayerTurn = true;
        this.gameMode = this.gameModeSelect.value;
        this.difficulty = this.difficultySelect.value;
        
        // 根据游戏模式显示/隐藏难度选择
        this.difficultySection.style.display = this.gameMode === 'pve' ? 'flex' : 'none';
        
        this.updateUI();
        this.drawBoard();
    }

    setupEventListeners() {
        // 游戏模式变化
        this.gameModeSelect.addEventListener('change', () => {
            this.initGame();
        });

        // 难度变化
        this.difficultySelect.addEventListener('change', () => {
            this.difficulty = this.difficultySelect.value;
        });

        // 鼠标点击事件
        this.canvas.addEventListener('click', (e) => {
            if (this.gameOver) return;
            if (this.gameMode === 'pve' && !this.isPlayerTurn) return;
            
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const row = Math.round((y - this.padding) / this.cellSize);
            const col = Math.round((x - this.padding) / this.cellSize);
            
            this.placePiece(row, col);
        });

        // 鼠标移动事件
        this.canvas.addEventListener('mousemove', (e) => {
            if (this.gameOver) return;
            if (this.gameMode === 'pve' && !this.isPlayerTurn) return;
            
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const row = Math.round((y - this.padding) / this.cellSize);
            const col = Math.round((x - this.padding) / this.cellSize);
            
            if (row >= 0 && row < this.boardSize && col >= 0 && col < this.boardSize) {
                if (this.hoverPos.x !== col || this.hoverPos.y !== row) {
                    this.hoverPos = { x: col, y: row };
                    this.drawBoard();
                }
            } else {
                // 鼠标移出棋盘区域时清除悬停提示
                if (this.hoverPos.x !== -1 || this.hoverPos.y !== -1) {
                    this.hoverPos = { x: -1, y: -1 };
                    this.drawBoard();
                }
            }
        });

        // 鼠标离开事件
        this.canvas.addEventListener('mouseleave', () => {
            this.hoverPos = { x: -1, y: -1 };
            this.drawBoard();
        });

        // 重新开始按钮
        this.resetBtn.addEventListener('click', () => {
            this.initGame();
        });
    }

    drawBoard() {
        // 清空画布
        this.ctx.fillStyle = '#f4e4bc';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制网格线
        this.ctx.strokeStyle = '#8B4513';
        this.ctx.lineWidth = 1;

        // 绘制垂直线
        for (let i = 0; i < this.boardSize; i++) {
            const x = this.padding + i * this.cellSize;
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.padding);
            this.ctx.lineTo(x, this.padding + (this.boardSize - 1) * this.cellSize);
            this.ctx.stroke();
        }

        // 绘制水平线
        for (let i = 0; i < this.boardSize; i++) {
            const y = this.padding + i * this.cellSize;
            this.ctx.beginPath();
            this.ctx.moveTo(this.padding, y);
            this.ctx.lineTo(this.padding + (this.boardSize - 1) * this.cellSize, y);
            this.ctx.stroke();
        }

        // 绘制棋子
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] !== 0) {
                    this.drawPiece(
                        this.padding + col * this.cellSize, 
                        this.padding + row * this.cellSize, 
                        this.board[row][col]
                    );
                }
            }
        }

        // 绘制悬停提示
        if (this.hoverPos.x >= 0 && this.hoverPos.y >= 0 && 
            this.board[this.hoverPos.y][this.hoverPos.x] === 0) {
            this.drawHoverHint(
                this.padding + this.hoverPos.x * this.cellSize, 
                this.padding + this.hoverPos.y * this.cellSize
            );
        }
    }

    drawPiece(x, y, player) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, this.cellSize * 0.35, 0, 2 * Math.PI);
        
        if (player === 1) {
            this.ctx.fillStyle = '#000000';
            this.ctx.fill();
            this.ctx.strokeStyle = '#333333';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        } else {
            this.ctx.fillStyle = '#FFFFFF';
            this.ctx.fill();
            this.ctx.strokeStyle = '#000000';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        }
    }

    drawHoverHint(x, y) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, this.cellSize * 0.25, 0, 2 * Math.PI);
        
        if (this.currentPlayer === 1) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        } else {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.lineWidth = 1;
        }
        
        this.ctx.fill();
        if (this.currentPlayer === 2) {
            this.ctx.stroke();
        }
    }

    placePiece(row, col) {
        if (row < 0 || row >= this.boardSize || col < 0 || col >= this.boardSize) {
            return false;
        }

        if (this.board[row][col] !== 0) {
            return false;
        }

        this.board[row][col] = this.currentPlayer;
        this.drawBoard();

        if (this.checkWin(row, col)) {
            this.gameOver = true;
            this.updateUI();
            setTimeout(() => {
                const winner = this.gameMode === 'pve' ? 
                    (this.currentPlayer === 1 ? '玩家' : 'AI') : 
                    (this.currentPlayer === 1 ? '黑棋' : '白棋');
                alert(`${winner}获胜！`);
            }, 100);
            return true;
        }

        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        this.isPlayerTurn = this.gameMode === 'pvp' ? true : !this.isPlayerTurn;
        
        this.updateUI();

        // AI 回合
        if (this.gameMode === 'pve' && !this.isPlayerTurn && !this.gameOver) {
            setTimeout(() => {
                this.aiMove();
            }, 500);
        }

        return true;
    }

    aiMove() {
        if (this.gameOver || this.isPlayerTurn) return;

        let move;
        switch (this.difficulty) {
            case 'easy':
                move = this.aiEasy();
                break;
            case 'medium':
                move = this.aiMedium();
                break;
            case 'hard':
                move = this.aiHard();
                break;
        }

        if (move) {
            this.placePiece(move.row, move.col);
        }
    }

    // 简单AI - 随机落子
    aiEasy() {
        const emptyCells = [];
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] === 0) {
                    emptyCells.push({ row, col });
                }
            }
        }
        
        if (emptyCells.length > 0) {
            return emptyCells[Math.floor(Math.random() * emptyCells.length)];
        }
        return null;
    }

    // 普通AI - 改进的评分系统，更具灵活性
    aiMedium() {
        const emptyCells = this.getEmptyNeighbors();
        if (emptyCells.length === 0) {
            return this.aiEasy(); // 如果没有邻近位置，随机落子
        }

        let bestMoves = [];
        let bestScore = -Infinity;

        // 首先检查是否有立即获胜的机会
        for (const cell of emptyCells) {
            this.board[cell.row][cell.col] = 2;
            if (this.checkWin(cell.row, cell.col)) {
                this.board[cell.row][cell.col] = 0;
                return cell; // 立即获胜
            }
            this.board[cell.row][cell.col] = 0;
        }

        // 检查是否需要阻挡对手获胜
        for (const cell of emptyCells) {
            this.board[cell.row][cell.col] = 1;
            if (this.checkWin(cell.row, cell.col)) {
                this.board[cell.row][cell.col] = 0;
                return cell; // 阻挡对手获胜
            }
            this.board[cell.row][cell.col] = 0;
        }

        // 评估每个位置的价值
        for (const cell of emptyCells) {
            const attackScore = this.evaluatePosition(cell.row, cell.col, 2);
            const defenseScore = this.evaluatePosition(cell.row, cell.col, 1) * 0.9;
            const positionScore = this.getPositionScore(cell.row, cell.col);
            
            // 添加一些随机因素增加变化性
            const randomFactor = Math.random() * 10;
            const totalScore = attackScore + defenseScore + positionScore + randomFactor;

            if (totalScore > bestScore) {
                bestScore = totalScore;
                bestMoves = [cell];
            } else if (Math.abs(totalScore - bestScore) < 5) {
                // 如果分数接近，添加到候选列表
                bestMoves.push(cell);
            }
        }

        // 从最佳选择中随机选择一个，增加不可预测性
        return bestMoves[Math.floor(Math.random() * bestMoves.length)] || emptyCells[0];
    }

    // 获取有邻近棋子的空位
    getEmptyNeighbors() {
        const emptyCells = [];
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] === 0 && this.hasNeighbor(row, col)) {
                    emptyCells.push({ row, col });
                }
            }
        }
        
        // 如果没有邻近的空位，返回中心附近的位置
        if (emptyCells.length === 0) {
            const center = Math.floor(this.boardSize / 2);
            for (let r = center - 2; r <= center + 2; r++) {
                for (let c = center - 2; c <= center + 2; c++) {
                    if (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && this.board[r][c] === 0) {
                        emptyCells.push({ row: r, col: c });
                    }
                }
            }
        }
        
        return emptyCells;
    }

    // 位置价值评分（中心区域更有价值）
    getPositionScore(row, col) {
        const center = Math.floor(this.boardSize / 2);
        const distanceFromCenter = Math.abs(row - center) + Math.abs(col - center);
        return Math.max(0, 10 - distanceFromCenter);
    }

    // 困难AI - 极大极小算法
    aiHard() {
        const depth = 3;
        const result = this.minimax(depth, true, -Infinity, Infinity);
        return result.move;
    }

    minimax(depth, isMaximizing, alpha, beta) {
        if (depth === 0) {
            return { score: this.evaluateBoard(), move: null };
        }

        const emptyCells = this.getEmptyCells();
        if (emptyCells.length === 0) {
            return { score: 0, move: null };
        }

        let bestMove = null;
        
        if (isMaximizing) {
            let maxEval = -Infinity;
            
            for (const cell of emptyCells) {
                this.board[cell.row][cell.col] = 2; // AI
                
                if (this.checkWin(cell.row, cell.col)) {
                    this.board[cell.row][cell.col] = 0;
                    return { score: 1000, move: cell };
                }
                
                const evaluation = this.minimax(depth - 1, false, alpha, beta);
                this.board[cell.row][cell.col] = 0;
                
                if (evaluation.score > maxEval) {
                    maxEval = evaluation.score;
                    bestMove = cell;
                }
                
                alpha = Math.max(alpha, evaluation.score);
                if (beta <= alpha) break;
            }
            
            return { score: maxEval, move: bestMove };
        } else {
            let minEval = Infinity;
            
            for (const cell of emptyCells) {
                this.board[cell.row][cell.col] = 1; // 玩家
                
                if (this.checkWin(cell.row, cell.col)) {
                    this.board[cell.row][cell.col] = 0;
                    return { score: -1000, move: cell };
                }
                
                const evaluation = this.minimax(depth - 1, true, alpha, beta);
                this.board[cell.row][cell.col] = 0;
                
                if (evaluation.score < minEval) {
                    minEval = evaluation.score;
                    bestMove = cell;
                }
                
                beta = Math.min(beta, evaluation.score);
                if (beta <= alpha) break;
            }
            
            return { score: minEval, move: bestMove };
        }
    }

    getEmptyCells() {
        const emptyCells = [];
        // 只考虑有棋子周围的空位，减少搜索空间
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] === 0 && this.hasNeighbor(row, col)) {
                    emptyCells.push({ row, col });
                }
            }
        }
        
        // 如果没有邻居，返回中心位置
        if (emptyCells.length === 0) {
            const center = Math.floor(this.boardSize / 2);
            emptyCells.push({ row: center, col: center });
        }
        
        return emptyCells;
    }

    hasNeighbor(row, col) {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = row + dr;
                const nc = col + dc;
                if (nr >= 0 && nr < this.boardSize && nc >= 0 && nc < this.boardSize) {
                    if (this.board[nr][nc] !== 0) return true;
                }
            }
        }
        return false;
    }

    evaluateBoard() {
        let score = 0;
        
        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                if (this.board[row][col] === 2) { // AI
                    score += this.evaluatePosition(row, col, 2);
                } else if (this.board[row][col] === 1) { // 玩家
                    score -= this.evaluatePosition(row, col, 1);
                }
            }
        }
        
        return score;
    }

    evaluatePosition(row, col, player) {
        const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
        let totalScore = 0;

        for (const [dx, dy] of directions) {
            let count = 1;
            let blocked = 0;

            // 正方向
            let r = row + dx, c = col + dy;
            while (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && this.board[r][c] === player) {
                count++;
                r += dx;
                c += dy;
            }
            if (r < 0 || r >= this.boardSize || c < 0 || c >= this.boardSize || this.board[r][c] !== 0) {
                blocked++;
            }

            // 反方向
            r = row - dx;
            c = col - dy;
            while (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && this.board[r][c] === player) {
                count++;
                r -= dx;
                c -= dy;
            }
            if (r < 0 || r >= this.boardSize || c < 0 || c >= this.boardSize || this.board[r][c] !== 0) {
                blocked++;
            }

            // 评分
            if (count >= 5) {
                totalScore += 100000;
            } else if (blocked === 0) {
                totalScore += [0, 1, 10, 100, 1000][count];
            } else if (blocked === 1) {
                totalScore += [0, 0, 1, 5, 50][count];
            }
        }

        return totalScore;
    }

    checkWin(row, col) {
        const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
        const player = this.board[row][col];

        for (let [dx, dy] of directions) {
            let count = 1;

            let r = row + dx, c = col + dy;
            while (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && 
                   this.board[r][c] === player) {
                count++;
                r += dx;
                c += dy;
            }

            r = row - dx;
            c = col - dy;
            while (r >= 0 && r < this.boardSize && c >= 0 && c < this.boardSize && 
                   this.board[r][c] === player) {
                count++;
                r -= dx;
                c -= dy;
            }

            if (count >= 5) {
                return true;
            }
        }

        return false;
    }

    updateUI() {
        if (this.gameMode === 'pve') {
            if (this.gameOver) {
                const winner = this.currentPlayer === 1 ? '玩家 (黑棋)' : 'AI (白棋)';
                this.currentPlayerSpan.textContent = winner;
                this.gameStatusSpan.textContent = `${winner.split(' ')[0]}获胜`;
                this.gameStatusSpan.className = 'winner';
            } else {
                const current = this.isPlayerTurn ? '玩家 (黑棋)' : 'AI (白棋)';
                this.currentPlayerSpan.textContent = current;
                this.gameStatusSpan.textContent = '进行中';
                this.gameStatusSpan.className = '';
            }
        } else {
            const playerName = this.currentPlayer === 1 ? '黑棋' : '白棋';
            this.currentPlayerSpan.textContent = playerName;
            
            if (this.gameOver) {
                this.gameStatusSpan.textContent = `${playerName}获胜`;
                this.gameStatusSpan.className = 'winner';
            } else {
                this.gameStatusSpan.textContent = '进行中';
                this.gameStatusSpan.className = '';
            }
        }
    }
}

// 游戏初始化
document.addEventListener('DOMContentLoaded', () => {
    new GobangGame();
});