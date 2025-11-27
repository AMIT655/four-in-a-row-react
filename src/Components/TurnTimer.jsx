import React from "react";
import "./TurnTimer.css";

function TurnTimer({ timeLeft, currentPlayer }) {
    return (
        <div className="turn-timer">
      <span>
        תור: {currentPlayer === "P1" ? "שחקן 1" : "שחקן 2"}
      </span>
            <span className="time">
        | זמן שנותר: {timeLeft} שניות
      </span>
        </div>
    );
}

export default TurnTimer;
