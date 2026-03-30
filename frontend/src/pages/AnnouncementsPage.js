import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './auth.css';

const AnnouncementsPage = () => {
  // const { role } = useParams(); // we get role from the URL: /announcements/teacher
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role?.trim().toLowerCase();

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        if (!role || !['teacher', 'student', 'admin'].includes(role.toLowerCase())) {
          throw new Error('Invalid role in URL');
        }

        if (['teacher', 'student'].includes(role.toLowerCase())) {
          const res = await axios.get(
            `http://localhost:5000/api/announcements/role/${role.toLowerCase()}`
          );
          setAnnouncements(res.data);
        } else {
          // Admin — fetch all announcements
          const res = await axios.get(`http://localhost:5000/api/announcements`);
          setAnnouncements(res.data);
        }
      } catch (err) {
        console.error('Error fetching announcements:', err);
        setError(err.response?.data?.message || err.message || 'Failed to load announcements');
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [role]);

  if (loading) return <div className="loading">Loading announcements...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="announcements-container">
      <h2>{role.charAt(0).toUpperCase() + role.slice(1)} Announcements</h2>
      {announcements.length === 0 ? (
        <p>No announcements available</p>
      ) : (
        announcements.map((a) => (
          <div key={a._id} className="announcement-card">
            <h3>{a.title}</h3>
            <p>{a.content}</p>
            <small>
              {new Date(a.date).toLocaleDateString()} • 
              {a.role === 'both'
                ? 'For Everyone'
                : `For ${role.charAt(0).toUpperCase() + role.slice(1)}s`}
            </small>
          </div>
        ))
      )}
    </div>
  );
};

export default AnnouncementsPage;
