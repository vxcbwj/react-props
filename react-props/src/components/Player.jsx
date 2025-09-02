import React from "react";
import Card from "react-bootstrap/Card";

export default function Player({ player }) {
  return (
    <Card style={{ width: "100%", height: "100%" }}>
      <Card.Img variant="top" src={player.imageUrl} alt={player.name} />
      <Card.Body>
        <Card.Title>{player.name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {player.team} <br />
          <strong>Nationality:</strong> {player.nationality} <br />
          <strong>Jersey #:</strong> {player.jerseyNumber} <br />
          <strong>Age:</strong> {player.age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
