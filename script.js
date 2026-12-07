
const grid = document.getElementById("sudoku-grid");

// Create 9 x 9 Sudoku grid
for (let i = 0; i < 81; i++) {
    const input = document.createElement("input");

    input.type = "text";
    input.maxLength = 1;
    input.inputMode = "numeric";
    input.id = "cell-" + i;

    input.addEventListener("input", function () {
        this.value = this.value.replace(/[^1-9]/g, "");
    });

    grid.appendChild(input);
}

// Read Sudoku values
function getBoard() {
    let board = [];

    for (let row = 0; row < 9; row++) {
        board[row] = [];

        for (let col = 0; col < 9; col++) {
            let value = document.getElementById(
                "cell-" + (row * 9 + col)
            ).value;

            board[row][col] = value === "" ? 0 : Number(value);
        }
    }

    return board;
}

// Check whether a number is valid
function isValid(board, row, col, num) {

    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) return false;
        if (board[i][col] === num) return false;
    }

    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(col / 3) * 3;

    for (let r = startRow; r < startRow + 3; r++) {
        for (let c = startCol; c < startCol + 3; c++) {
            if (board[r][c] === num) return false;
        }
    }

    return true;
}

// Check existing puzzle
function validateBoard(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            let num = board[row][col];

            if (num !== 0) {
                board[row][col] = 0;

                if (!isValid(board, row, col, num)) {
                    board[row][col] = num;
                    return false;
                }

                board[row][col] = num;
            }
        }
    }

    return true;
}

// Backtracking algorithm
function solve(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {

                for (let num = 1; num <= 9; num++) {

                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;

                        if (solve(board)) {
                            return true;
                        }

                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

// Display solved Sudoku
function solveSudoku() {
    let board = getBoard();
    let message = document.getElementById("message");

    if (!validateBoard(board)) {
        message.textContent = "Invalid Sudoku! Check duplicate numbers.";
        return;
    }

    if (solve(board)) {

        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                document.getElementById(
                    "cell-" + (row * 9 + col)
                ).value = board[row][col];
            }
        }

        message.textContent = "Sudoku Solved Successfully!";
    } else {
        message.textContent = "No solution exists for this puzzle!";
    }
}

// Clear Sudoku grid
function clearGrid() {
    for (let i = 0; i < 81; i++) {
        document.getElementById("cell-" + i).value = "";
    }

    document.getElementById("message").textContent =
        "Grid cleared! Enter a new puzzle.";
}
