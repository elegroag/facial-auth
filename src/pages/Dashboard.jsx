import React from 'react';
import { Container, Card } from 'react-bootstrap';

function Dashboard() {
  return (
    <Container className="mt-5">
      <Card>
        <Card.Body>
          <h3>🎉 Bienvenido al Dashboard</h3>
          <p>Has iniciado sesión con éxito mediante reconocimiento facial.</p>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Dashboard;
