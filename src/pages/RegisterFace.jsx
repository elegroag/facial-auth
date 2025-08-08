import React, { useRef, useState } from 'react';
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap';
import Webcam from 'react-webcam';
import axios from 'axios';

const videoConstraints = {
  width: 400,
  height: 300,
  facingMode: "user"
};

function RegisterFace() {
  const webcamRef = useRef(null);
  const [name, setName] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const captureAndRegister = async () => {
    if (!name.trim()) {
      setResult({ success: false, message: "El nombre es obligatorio" });
      return;
    }

    const screenshot = webcamRef.current.getScreenshot();
    if (!screenshot) {
      setResult({ success: false, message: "No se pudo capturar imagen" });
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

      <div className="mt-3">
        <Webcam
          audio={false}
          height={300}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={400}
          videoConstraints={videoConstraints}
        />
      </div>

      <Button className="mt-3" onClick={captureAndRegister} disabled={loading}>
        {loading ? <Spinner animation="border" size="sm" /> : "Registrar rostro"}
      </Button>

      {result && (
        <Alert className="mt-3" variant={result.success ? 'success' : 'danger'}>
          {result.message}
        </Alert>
      )}
    </Container>
  );
}

export default RegisterFace;
