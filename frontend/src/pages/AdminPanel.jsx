import { useEffect, useState } from 'react';
import '../styles/admin.css';

export default function AdminPanel() {
  const token = localStorage.getItem('token');
  const [activeTab, setActiveTab] = useState('students');
  const [data, setData] = useState({
    students: [],
    courses: [],
    fees: [],
    results: []
  });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, [activeTab]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      
      // TODO: Implement API calls based on activeTab
      // POST /students/all - get all students
      // GET /courses - get all courses
      // GET /fees - get all fees
      // GET /results - get all results
      
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const renderTabContent = () => {
    switch(activeTab) {
      case 'students':
        return (
          <div>
            <h3>Student Management</h3>
            <button onClick={() => { setFormType('student'); setShowForm(true); }}>+ Add Student</button>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.students.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.user?.name}</td>
                    <td>{student.user?.email}</td>
                    <td>{student.phone}</td>
                    <td><button>Edit</button> <button>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'courses':
        return (
          <div>
            <h3>Course Management</h3>
            <button onClick={() => { setFormType('course'); setShowForm(true); }}>+ Add Course</button>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Fees</th>
                  <th>Duration</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.courses.map(course => (
                  <tr key={course.id}>
                    <td>{course.id}</td>
                    <td>{course.name}</td>
                    <td>₹{course.fees}</td>
                    <td>{course.duration}</td>
                    <td><button>Edit</button> <button>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'fees':
        return (
          <div>
            <h3>Fee Management</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Total</th>
                  <th>Paid</th>
                  <th>Remaining</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.fees.map(fee => (
                  <tr key={fee.id}>
                    <td>{fee.id}</td>
                    <td>{fee.student_id}</td>
                    <td>{fee.course_id}</td>
                    <td>₹{fee.total_amount}</td>
                    <td>₹{fee.paid_amount}</td>
                    <td>₹{fee.remaining_amount}</td>
                    <td>{fee.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'results':
        return (
          <div>
            <h3>Results Management</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Marks</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.results.map(result => (
                  <tr key={result.id}>
                    <td>{result.id}</td>
                    <td>{result.student_id}</td>
                    <td>{result.course_id}</td>
                    <td>{result.marks}/{result.total_marks}</td>
                    <td>{result.status}</td>
                    <td><button>Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="admin-container">
      <h1>Admin Panel</h1>
      
      <div className="admin-tabs">
        <button 
          className={activeTab === 'students' ? 'active' : ''} 
          onClick={() => setActiveTab('students')}
        >
          👥 Students
        </button>
        <button 
          className={activeTab === 'courses' ? 'active' : ''} 
          onClick={() => setActiveTab('courses')}
        >
          📚 Courses
        </button>
        <button 
          className={activeTab === 'fees' ? 'active' : ''} 
          onClick={() => setActiveTab('fees')}
        >
          💳 Fees
        </button>
        <button 
          className={activeTab === 'results' ? 'active' : ''} 
          onClick={() => setActiveTab('results')}
        >
          📊 Results
        </button>
      </div>

      <div className="admin-content">
        {renderTabContent()}
      </div>
    </div>
  );
}
