import React from "react";
import "./PlayerSettings.css";

function PlayerSettings({
                            player1Color,
                            player2Color,
                            setPlayer1Color,
                            setPlayer2Color,
                        }) {
    const colors = ["red", "yellow", "green", "blue", "purple", "orange"];

    return (
        <div className="player-settings">
            <h3>בחירת צבעים לשחקנים</h3>

            <div className="color-picker">
                <label>שחקן 1:</label>
                <select
                    value={player1Color}
                    onChange={(e) => setPlayer1Color(e.target.value)}
                >
                    {colors.map((color) => (
                        <option
                            key={color}
                            value={color}
                            disabled={color === player2Color} //  לא נותנים לבחור צבע של שחקן 2 אם נבחר כבר הצבהע
                        >
                            {color}
                        </option>
                    ))}
                </select>
            </div>

            <div className="color-picker">
                <label>שחקן 2:</label>
                <select
                    value={player2Color}
                    onChange={(e) => setPlayer2Color(e.target.value)}
                >
                    {colors.map((color) => (
                        <option
                            key={color}
                            value={color}
                            disabled={color === player1Color} //  לא נותנים לבחור צבע של שחקן 1
                        >
                            {color}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default PlayerSettings;

