import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RegisterFace from './pages/RegisterFace';
import Webcam from './pages/Webcam';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisterFace />} />
        <Route path="/login" element={<Webcam />} />
      </Routes>
    </Router>
  );
}

export default App;
