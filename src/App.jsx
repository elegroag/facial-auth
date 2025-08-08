import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RegisterFace from './pages/RegisterFace';
import WebcamAuth from './pages/WebcamAuth';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisterFace />} />
        <Route path="/login" element={<WebcamAuth />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
