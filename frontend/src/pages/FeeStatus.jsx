import { useEffect, useState } from 'react';
import '../styles/pages.css';

export default function FeeStatus() {
  const token = localStorage.getItem('token');
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = async () => {
    try {
      // TODO: Call API to fetch student fees
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container error-message">{error}</div>;

  const getTotalStats = () => {
    return fees.reduce((acc, fee) => ({
      total: acc.total + fee.total_amount,
      paid: acc.paid + fee.paid_amount,
      remaining: acc.remaining + fee.remaining_amount
    }), { total: 0, paid: 0, remaining: 0 });
  };

  const stats = getTotalStats();

  return (
    <div className="container">
      <h1>Fee Status</h1>
      
      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Fees</h3>
          <p className="stat-value">₹{stats.total.toFixed(2)}</p>
        </div>
        <div className="stat-box">
          <h3>Paid</h3>
          <p className="stat-value" style={{color: 'green'}}>₹{stats.paid.toFixed(2)}</p>
        </div>
        <div className="stat-box">
          <h3>Remaining</h3>
          <p className="stat-value" style={{color: 'red'}}>₹{stats.remaining.toFixed(2)}</p>
        </div>
      </div>

      <h2>Fee Details</h2>
      {fees.length === 0 ? (
        <p>No fee records found.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Remaining</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {fees.map(fee => (
              <tr key={fee.id}>
                <td>{fee.course?.name}</td>
                <td>₹{fee.total_amount.toFixed(2)}</td>
                <td>₹{fee.paid_amount.toFixed(2)}</td>
                <td>₹{fee.remaining_amount.toFixed(2)}</td>
                <td><span className={`status ${fee.status}`}>{fee.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
