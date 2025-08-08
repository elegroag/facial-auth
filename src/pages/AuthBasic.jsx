import React, { useState } from 'react';
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';
import './App.css'

function AuthBasic() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/authenticate', formData);
      setResult({ success: true, user: res.data.user });
    } catch (err) {
      setResult({ success: false, message: err.response?.data?.message || 'Error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <h2>Autenticación Facial</h2>
      <Form>
        <Form.Group controlId="formFile">
          <Form.Label>Sube una foto para autenticarte</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
        </Form.Group>
        <Button className="mt-3" onClick={handleUpload} disabled={loading}>
          {loading ? <Spinner animation="border" size="sm" /> : 'Autenticar'}
        </Button>
      </Form>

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

export default AuthBasic;
