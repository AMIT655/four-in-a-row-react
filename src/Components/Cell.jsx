import React from "react";
import "./Cell.css";

function Cell({ value, onClick, player1Color, player2Color, isLastMove }) {
    const style = {};

    if (value === "P1") style.backgroundColor = player1Color;
    if (value === "P2") style.backgroundColor = player2Color;


    const extraClass = isLastMove && value ? " cell-fall" : "";

    return (
        <div
            className={`cell${extraClass}`}
            style={style}
            onClick={onClick}
        />
    );
}

export default Cell;




