import { useEffect, useState } from 'react';
import '../styles/dashboard.css';

export default function Dashboard() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));
  const [data, setData] = useState({
    student: null,
    enrollments: [],
    fees: [],
    results: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // TODO: Fetch student profile, enrollments, fees, results
      // This requires creating an API endpoint that returns all dashboard data
      
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container error-message">{error}</div>;

  return (
    <div className="dashboard-container">
      <h1>Welcome, {user?.name}!</h1>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>👤 Profile</h3>
          <p>View and update your profile information</p>
          <a href="/profile" className="btn-link">Go to Profile</a>
        </div>

        <div className="dashboard-card">
          <h3>📚 My Courses</h3>
          <p>View your enrolled courses and progress</p>
          <a href="/courses" className="btn-link">View Courses</a>
        </div>

        <div className="dashboard-card">
          <h3>💳 Fee Status</h3>
          <p>Check your fee payment status</p>
          <a href="/fees" className="btn-link">View Fees</a>
        </div>

        <div className="dashboard-card">
          <h3>📊 Results</h3>
          <p>Check your course results and marks</p>
          <a href="/results" className="btn-link">View Results</a>
        </div>
      </div>
    </div>
  );
}
