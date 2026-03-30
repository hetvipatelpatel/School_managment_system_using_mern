import { useState } from 'react';
import axios from 'axios';
import './style.css';
import BackButton from "./BackButton";

const SendAnnouncement = () => {
  const [formData, setFormData] = useState({ 
    title: '', 
    content: '', 
    role: 'both' 
  });
  const [errors, setErrors] = useState({});
  const [responseMessage, setResponseMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setResponseMessage('');

    try {
      const response = await axios.post(
        'http://localhost:5000/api/announcements/send', 
        formData,
        {
          headers: {
            'Content-Type': 'application/json',
            // Add auth header if needed
            // 'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      setResponseMessage('✅ Announcement sent successfully!');
      setFormData({ title: '', content: '', role: 'both' });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setResponseMessage(
          `❌ ${err.response?.data?.message || 'Error sending announcement'}`
        );
      }
    }
  };

  return (
    <>
    <BackButton></BackButton>
    <div className="registration-container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h2>📢 Send Announcement</h2>

        {responseMessage && (
          <div className={`form-message ${
            responseMessage.includes('✅') ? 'success' : 'error'
          }`}>
            {responseMessage}
          </div>
        )}

        <div className="form-group">
          <label>📝 Title</label>
          <input
            type="text"
            name="title"
            placeholder="Announcement title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
            className={errors.title ? 'error-field' : ''}
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>📨 Message</label>
          <textarea
            rows="4"
            name="content"
            placeholder="Type your message here"
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            required
            className={errors.content ? 'error-field' : ''}
            style={{ resize: 'none' }}
          />
          {errors.content && <span className="error-text">{errors.content}</span>}
        </div>

        <div className="form-group">
          <label>👥 Send To</label>
          <select
            name="role"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            required
            className={errors.role ? 'error-field' : ''}
          >
            <option value="both">Both Teachers and Students</option>
            <option value="teacher">Teachers Only</option>
            <option value="student">Students Only</option>
          </select>
          {errors.role && <span className="error-text">{errors.role}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Send Announcement
        </button>
      </form>
    </div></>
  );
};

export default SendAnnouncement;