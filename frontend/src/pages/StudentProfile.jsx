import { useEffect, useState } from 'react';
import '../styles/pages.css';

export default function StudentProfile() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // TODO: Call API to fetch student profile
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      // TODO: Call API to update profile
      setEditMode(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h1>Student Profile</h1>
      
      <div className="profile-card">
        {profile?.photo_url && <img src={profile.photo_url} alt="Profile" className="profile-photo" />}
        
        {editMode ? (
          <form className="form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" name="name" value={user?.name} disabled />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={user?.email} disabled />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Education</label>
              <input type="text" name="education" value={formData.education || ''} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Address</label>
              <textarea name="address" value={formData.address || ''} onChange={handleChange}></textarea>
            </div>
            <button type="button" onClick={handleSave}>Save</button>
            <button type="button" onClick={() => setEditMode(false)}>Cancel</button>
          </form>
        ) : (
          <div className="profile-info">
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Phone:</strong> {profile?.phone || 'N/A'}</p>
            <p><strong>Education:</strong> {profile?.education || 'N/A'}</p>
            <p><strong>Address:</strong> {profile?.address || 'N/A'}</p>
            <button onClick={() => setEditMode(true)}>Edit Profile</button>
          </div>
        )}
      </div>
    </div>
  );
}
