import React, { useState, useEffect } from "react";
import "./Board.css";
import Cell from "./Cell";
import TurnTimer from "./TurnTimer";

// קבועים
const NUM_ROWS = 6;
const NUM_COLS = 7;
const TURN_TIME = 22;

function createEmptyBoard() {
    return Array.from({ length: NUM_ROWS }, () =>
        Array(NUM_COLS).fill(null)
    );
}


function Board({ player1Color, player2Color }) {
    const [board, setBoard] = useState(createEmptyBoard());
    const [currentPlayer, setCurrentPlayer] = useState("P1");
    const [winner, setWinner] = useState(null);
    const [timeLeft, setTimeLeft] = useState(TURN_TIME);
    const [lastMove, setLastMove] = useState(null); //  שמירת המהלך האחרון

    // אינטרוול שסופר אחורה בכל תור
    useEffect(() => {
        if (winner) return; // אם המשחק נגמר אז לא מפעילים טיימר

        const intervalId = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {

                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        // ניקוי האינטרוול כשמתחלף תור
        return () => clearInterval(intervalId);
    }, [currentPlayer, winner]);

    // אינטרוול שסופר אחורה בכל תור
    useEffect(() => {
        if (winner) return;

        const intervalId = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    // הזמן נגמר  מחליפים תור ומאפסים זמן
                    setCurrentPlayer((prevPlayer) =>
                        prevPlayer === "P1" ? "P2" : "P1"
                    );
                    setLastMove(null);       // אין מהלך חדש, הזמן פשוט נגמר
                    return TURN_TIME;        // זמן חדש לשחקן הבא
                }
                return prev - 1;             // סופרים אחורה
            });
        }, 1000);


        return () => clearInterval(intervalId);
    }, [winner]);



    function handleColumnClick(colIndex) {
        if (winner) return;

        // מוצא את התא התחתון הפנוי באותה עמודה
        const newBoard = board.map((row) => [...row]);
        for (let row = NUM_ROWS - 1; row >= 0; row--) {
            if (!newBoard[row][colIndex]) {
                newBoard[row][colIndex] = currentPlayer;
                setBoard(newBoard);

                // שומרים את המהלך האחרון לצורך האנימציה
                setLastMove({ row, col: colIndex });

                if (checkWinner(newBoard, row, colIndex, currentPlayer)) {
                    setWinner(currentPlayer);
                } else {
                    // מחליפים תור לשחקן השני
                    setCurrentPlayer((prev) => (prev === "P1" ? "P2" : "P1"));
                    setTimeLeft(TURN_TIME); // מאפסים זמן לתור החדש
                }
                break;
            }
        }
    }

    // איפוס משחק
    function handleNewGame() {
        setBoard(createEmptyBoard());
        setCurrentPlayer("P1");
        setWinner(null);
        setTimeLeft(TURN_TIME);
        setLastMove(null);
    }

    return (
        <div className="board-wrapper">

            <TurnTimer timeLeft={timeLeft} currentPlayer={currentPlayer} />


            <div className="status">
                {winner
                    ? `המשחק נגמר! המנצח: ${
                        winner === "P1" ? "שחקן 1" : "שחקן 2"
                    }`
                    : "המשחק בעיצומו"}
            </div>

            <button className="new-game-btn" onClick={handleNewGame}>
                משחק חדש
            </button>

            <div className="board">
                {board.map((row, rowIndex) => (
                    <div className="board-row" key={rowIndex}>
                        {row.map((cellValue, colIndex) => (
                            <Cell
                                key={`${rowIndex}-${colIndex}`}
                                value={cellValue}
                                onClick={() => handleColumnClick(colIndex)}
                                player1Color={player1Color}
                                player2Color={player2Color}
                                //  האם זה התא של המהלך האחרון?
                                isLastMove={
                                    lastMove &&
                                    lastMove.row === rowIndex &&
                                    lastMove.col === colIndex
                                }
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

// פונקציה לבדיקת ניצחון
function checkWinner(board, row, col, player) {
    function countDirection(deltaRow, deltaCol) {
        let r = row + deltaRow;
        let c = col + deltaCol;
        let count = 0;

        while (
            r >= 0 &&
            r < NUM_ROWS &&
            c >= 0 &&
            c < NUM_COLS &&
            board[r][c] === player
            ) {
            count++;
            r += deltaRow;
            c += deltaCol;
        }

        return count;
    }

    // לכל כיוון נבדוק כמה רצף יש משני הצדדים
    const directions = [
        [0, 1],  // אופקי
        [1, 0],  // אנכי
        [1, 1],  // אלכסון \
        [1, -1], // אלכסון /
    ];

    for (const [dr, dc] of directions) {
        const total =
            1 + // התא שהונח עכשיו
            countDirection(dr, dc) +
            countDirection(-dr, -dc);

        if (total >= 4) return true;
    }

    return false;
}

export default Board;






