const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset-btn");
let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// Function to check if the current player has won
const checkWinner = () => {
    const winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            return true;
        }
    }
    return false;
};

// Function to handle the cell click
const handleCellClick = (e, index) => {
    if (!gameBoard[index] && gameActive) {
        gameBoard[index] = currentPlayer;
        e.target.textContent = currentPlayer;

        if (checkWinner()) {
            gameActive = false;
            statusText.textContent = `${currentPlayer} wins!`;
        } else if (!gameBoard.includes("")) {
            gameActive = false;
            statusText.textContent = "It's a draw!";
        } else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            statusText.textContent = `${currentPlayer}'s turn`;
        }
    }
};

// Function to reset the game
const resetGame = () => {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Player 1's turn (X)";
    cells.forEach(cell => cell.textContent = "");
};

// Add event listeners to cells
cells.forEach((cell, index) => {
    cell.addEventListener("click", (e) => handleCellClick(e, index));
});

// Reset game button functionality
resetButton.addEventListener("click", resetGame);
