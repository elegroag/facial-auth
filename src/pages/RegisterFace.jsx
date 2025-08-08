import React, { useRef, useState } from 'react';
import { Container, Form, Button, Alert, Spinner, Image, Row, Col, ListGroup } from 'react-bootstrap';
import Webcam from 'react-webcam';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const videoConstraints = {
  width: 400,
  height: 300,
  facingMode: 'user'
};

function RegisterFace() {
  const webcamRef = useRef(null);
  const [name, setName] = useState('');
  const [screenshot, setScreenshot] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCapture = () => {
    const img = webcamRef.current.getScreenshot();
    if (img) {
      setScreenshot(img);
      setResult(null);
    }
  };

  const handleRetry = () => {
    setScreenshot(null);
    setResult(null);
  };

  const handleRegister = async () => {
    if (!name.trim()) {
      setResult({ success: false, message: 'El nombre es obligatorio' });
      return;
    }

    if (!screenshot) {
      setResult({ success: false, message: 'No hay imagen capturada' });
      return;
    }

    const blob = await fetch(screenshot).then(res => res.blob());
    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', blob, `${name}.jpg`);

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/register', formData);
      setResult({ success: true, message: res.data.message });
      setName('');
      setScreenshot(null);

      const navigate = useNavigate();
      setTimeout(() => {
        
        navigate('/login');
      }, 2000); // Redirige después de 2 segundos

    } catch (err) {
      setResult({
        success: false,
        message: err.response?.data?.message || 'Error al registrar'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <h3>Registro Facial</h3>

      <Form>
        <Form.Group>
          <Form.Label>Nombre del usuario</Form.Label>
          <Form.Control
            type="text"
            placeholder="ej. juan_perez"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>
      </Form>

      {!screenshot && (
        <>
          <h5 className="mt-4">📋 Recomendaciones antes de capturar</h5>
          <ListGroup className="mb-3">
            <ListGroup.Item>📌 Ubica tu cara en el centro de la cámara</ListGroup.Item>
            <ListGroup.Item>💡 Usa buena iluminación frontal (evita luz detrás)</ListGroup.Item>
            <ListGroup.Item>😐 Mantén una expresión neutra y mira al frente</ListGroup.Item>
            <ListGroup.Item>🧢 Evita objetos que oculten el rostro (gorras, gafas oscuras)</ListGroup.Item>
            <ListGroup.Item>👤 Solo una persona debe aparecer en la imagen</ListGroup.Item>
          </ListGroup>
        </>
      )}

      <Row>
        <Col>
          {!screenshot ? (
            <>
              <Webcam
                audio={false}
                height={300}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                width={400}
                videoConstraints={videoConstraints}
              />
              <Form.Group>
                <Button className="mt-2" onClick={handleCapture}>
                  Capturar rostro
                </Button>
              </Form.Group>
            </>
          ) : (
            <>
              <h6 className="mt-3">📸 Vista previa</h6>
              <Image src={screenshot} thumbnail height={300} width={400} />
              <div className="mt-2">
                <Button
                  className="me-2"
                  variant="success"
                  onClick={handleRegister}
                  disabled={loading}
                >
                  {loading ? (
                    <Spinner animation="border" size="sm" />
                  ) : (
                    'Confirmar y registrar'
                  )}
                </Button>
                <Button variant="secondary" onClick={handleRetry}>
                  Reintentar
                </Button>
              </div>
            </>
          )}
        </Col>
      </Row>

      {result && (
        <Alert className="mt-4" variant={result.success ? 'success' : 'danger'}>
          {result.message}
        </Alert>
      )}
    </Container>
  );
}

export default RegisterFace;
