import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AdminPanel from './pages/AdminPanel';
import Dashboard from './pages/Dashboard';
import FeeStatus from './pages/FeeStatus';
import Login from './pages/Login';
import MyCourses from './pages/MyCourses';
import Results from './pages/Results';
import Signup from './pages/Signup';
import StudentProfile from './pages/StudentProfile';
import './styles/global.css';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/admin" element={<PrivateRoute><AdminPanel /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><StudentProfile /></PrivateRoute>} />
            <Route path="/courses" element={<PrivateRoute><MyCourses /></PrivateRoute>} />
            <Route path="/fees" element={<PrivateRoute><FeeStatus /></PrivateRoute>} />
            <Route path="/results" element={<PrivateRoute><Results /></PrivateRoute>} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
