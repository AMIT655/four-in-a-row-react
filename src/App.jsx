import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Board from "./components/Board";
import PlayerSettings from "./components/PlayerSettings";

function App() {
    const [player1Color, setPlayer1Color] = useState("red");
    const [player2Color, setPlayer2Color] = useState("yellow");

    return (
        <div className="app">
            <Header />

            <PlayerSettings
                player1Color={player1Color}
                player2Color={player2Color}
                setPlayer1Color={setPlayer1Color}
                setPlayer2Color={setPlayer2Color}
            />

            <Board
                player1Color={player1Color}
                player2Color={player2Color}
            />
        </div>
    );
}

export default App;






