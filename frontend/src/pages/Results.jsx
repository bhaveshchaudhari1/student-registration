import { useEffect, useState } from 'react';
import '../styles/pages.css';

export default function Results() {
  const token = localStorage.getItem('token');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      // TODO: Call API to fetch student results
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
      <h1>My Results</h1>
      
      {results.length === 0 ? (
        <p>No results published yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Marks</th>
              <th>Total Marks</th>
              <th>Percentage</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map(result => {
              const percentage = ((result.marks / result.total_marks) * 100).toFixed(2);
              return (
                <tr key={result.id}>
                  <td>{result.course?.name}</td>
                  <td>{result.marks}</td>
                  <td>{result.total_marks}</td>
                  <td>{percentage}%</td>
                  <td><span className={`status ${result.status}`}>{result.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
