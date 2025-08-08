import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { Button, Container, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const videoConstraints = {
  width: 400,
  height: 300,
  facingMode: "user"
};

function WebcamAuth() {
  const webcamRef = useRef(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const capture = async () => {
    const screenshot = webcamRef.current.getScreenshot();
    if (!screenshot) return;

    // Convert base64 to blob
    const blob = await fetch(screenshot).then(res => res.blob());

    const formData = new FormData();
    formData.append('image', blob, 'webcam.jpg');

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/authenticate', formData);
      setResult({ success: true, user: res.data.user });
    } catch (err) {
      setResult({
        success: false,
        message: err.response?.data?.message || 'Error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <h3>Autenticación facial por webcam</h3>
      <Webcam
        audio={false}
        height={300}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={400}
        videoConstraints={videoConstraints}
      />
      <div className="mt-3">
        <Button onClick={capture} disabled={loading}>
          {loading ? <Spinner animation="border" size="sm" /> : 'Capturar y autenticar'}
        </Button>
      </div>

      {result && (
        <Alert className="mt-4" variant={result.success ? 'success' : 'danger'}>
          {result.success
            ? `✅ Usuario reconocido: ${result.user}`
            : `❌ Error: ${result.message}`}
        </Alert>
      )}
    </Container>
  );
}

export default WebcamAuth;
