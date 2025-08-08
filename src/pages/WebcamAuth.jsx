import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Container, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const videoConstraints = {
  width: 400,
  height: 300,
  facingMode: 'user'
};

function WebcamAuth() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (!authenticated && webcamRef.current) {
        captureAndAuthenticate();
      }
    }, 2000);

    return () => clearInterval(interval); // Limpia el intervalo si se desmonta
  }, [authenticated]);

  const captureAndAuthenticate = async () => {
    const screenshot = webcamRef.current.getScreenshot();
    if (!screenshot) return;

    const blob = await fetch(screenshot).then((res) => res.blob());
    const formData = new FormData();
    formData.append('image', blob, 'auth.jpg');

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/authenticate', formData);
      setAuthenticated(true);
      setResult({ success: true, user: res.data.user, distance: res.data.distance });
      // Redirige al dashboard después de 2 segundos
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (err) {
      setResult({
        success: false,
        message: err.response?.data?.message || 'Error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <h3>Autenticación facial automática</h3>

      <Webcam
        audio={false}
        height={300}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={400}
        videoConstraints={videoConstraints}
      />

      {loading && <Spinner className="mt-3" animation="border" />}

      {result && (
        <Alert className="mt-4" variant={result.success ? 'success' : 'danger'}>
          {result.success
            ? `✅ Bienvenido ${result.user} (distancia: ${result.distance.toFixed(3)})`
            : `❌ ${result.message}`}
        </Alert>
      )}
    </Container>
  );
}

export default WebcamAuth;
