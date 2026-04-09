import { useEffect, useState } from 'react';
import '../styles/pages.css';

export default function MyCourses() {
  const token = localStorage.getItem('token');
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      // TODO: Call API to fetch student enrollments
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container error-message">{error}</div>;

  return (
    <div className="container">
      <h1>My Courses</h1>
      
      {enrollments.length === 0 ? (
        <p>You are not enrolled in any courses yet.</p>
      ) : (
        <div className="courses-grid">
          {enrollments.map(enrollment => (
            <div key={enrollment.id} className="course-card">
              <h3>{enrollment.course?.name}</h3>
              <p>{enrollment.course?.description}</p>
              <p><strong>Duration:</strong> {enrollment.course?.duration}</p>
              <p><strong>Status:</strong> {enrollment.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
