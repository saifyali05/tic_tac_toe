 document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll(".Game");
    let currentPlayer = "X";

    const checkWinner = () => {
        const winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let condition of winningConditions) {
            const [a, b, c] = condition;
            if (
                boxes[a].textContent === currentPlayer &&
                boxes[b].textContent === currentPlayer &&
                boxes[c].textContent === currentPlayer
            ) {
                // Highlight the winning boxes
                boxes[a].classList.add("winner");
                boxes[b].classList.add("winner");
                boxes[c].classList.add("winner");

                alert(`Player ${currentPlayer} wins!`);
                resetGame();
                return true;
            }
        }

        if (Array.from(boxes).every(box => box.textContent !== "")) {
            alert("It's a draw!");
            resetGame();
            return true;
        }

        return false;
    };

    const handleBoxClick = (e) => {
        if (e.target.textContent !== "") return;

        e.target.textContent = currentPlayer;

        if (!checkWinner()) {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
        }
    };

    const resetGame = () => {
        boxes.forEach(box => {
            box.textContent = "";
            box.classList.remove("winner"); // Remove the highlight
        });
        currentPlayer = "X";
    };

    boxes.forEach(box => box.addEventListener("click", handleBoxClick));

    const resetButton = document.createElement("button");
    resetButton.textContent = "Reset Game";
    resetButton.addEventListener("click", resetGame);
    document.body.appendChild(resetButton);
});