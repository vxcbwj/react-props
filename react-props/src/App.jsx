import React from "react";
import Player from "./components/Player"; // Player component
import players from "./components/Players"; // players data

export default function App() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        width: "100%",
        padding: "20px",
      }}
    >
      {players.map((player, index) => (
        <Player key={index} player={player} />
      ))}
    </div>
  );
}
