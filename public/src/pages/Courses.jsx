import axios from 'axios';
import { useEffect, useState } from 'react';
import '../styles/courses.css';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:8000/courses/');
      setCourses(response.data);
      setLoading(false);
    } catch (err) {
      // If API fails, show sample courses
      setSampleCourses();
    }
  };

  const setSampleCourses = () => {
    const sampleCourses = [
      {
        id: 1,
        name: 'Web Development Fundamentals',
        description: 'Learn HTML, CSS, JavaScript, and build responsive websites',
        fees: 15000,
        duration: '12 weeks'
      },
      {
        id: 2,
        name: 'React Advanced',
        description: 'Master React.js with hooks, context, and state management',
        fees: 18000,
        duration: '8 weeks'
      },
      {
        id: 3,
        name: 'Python for Data Science',
        description: 'Learn Python, Pandas, NumPy, and Machine Learning basics',
        fees: 20000,
        duration: '10 weeks'
      },
      {
        id: 4,
        name: 'AWS Cloud Certification',
        description: 'Prepare for AWS Solutions Architect Associate certification',
        fees: 25000,
        duration: '12 weeks'
      },
      {
        id: 5,
        name: 'Flutter Mobile Development',
        description: 'Build cross-platform mobile apps with Flutter and Dart',
        fees: 18000,
        duration: '10 weeks'
      },
      {
        id: 6,
        name: 'DevOps Essentials',
        description: 'Learn Docker, Kubernetes, CI/CD, and cloud deployment',
        fees: 22000,
        duration: '8 weeks'
      }
    ];
    setCourses(sampleCourses);
    setLoading(false);
  };

  if (loading) return <div className="container"><p>Loading courses...</p></div>;

  return (
    <div className="courses-page">
      <div className="container">
        <h1>Our Courses</h1>
        <p className="course-intro">Choose from our wide range of professional IT courses</p>

        <div className="courses-list">
          {courses.map(course => (
            <div key={course.id} className="course-item">
              <div className="course-header">
                <h3>{course.name}</h3>
                <p className="course-duration">⏱️ {course.duration}</p>
              </div>
              <p className="course-description">{course.description}</p>
              <div className="course-footer">
                <p className="course-fee">💰 ₹{course.fees.toLocaleString()}</p>
                <a href="http://localhost:3000/signup" className="enroll-btn">Enroll Now</a>
              </div>
            </div>
          ))}
        </div>

        {courses.length === 0 && (
          <p style={{ textAlign: 'center', padding: '2rem' }}>No courses available yet.</p>
        )}
      </div>
    </div>
  );
}
