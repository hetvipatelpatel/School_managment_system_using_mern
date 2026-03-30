import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css';
import BackButton from "./BackButton";

const SetTimetable = () => {
  const [teachers, setTeachers] = useState([]);
  const [availableStandards, setAvailableStandards] = useState([]);
  const [message, setMessage] = useState('');

  const [data, setData] = useState({
    teacher: '',
    subject: '',
    standard: '',
    periodNumber: '',
    day: ''
  });

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/teachers/all');
        setTeachers(res.data);
      } catch (err) {
        console.error('Error fetching teachers:', err);
      }
    };
    fetchTeachers();
  }, []);

  const handleTeacherChange = (e) => {
    const teacherName = e.target.value;
    const selectedTeacher = teachers.find((t) => t.name === teacherName);

    if (selectedTeacher) {
      setAvailableStandards(selectedTeacher.classesAssigned || []);
      setData((prev) => ({
        ...prev,
        teacher: teacherName, // store name not ID
        subject: selectedTeacher.subjects || '', // single string
        standard: '' // reset standard
      }));
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/timetable/set', data).then(res => alert(res.data.message))
  .catch(err => alert(err.response.data.message))
      setData({
        teacher: '',
        subject: '',
        standard: '',
        periodNumber: '',
        day: ''
      });
      setAvailableStandards([]);
    } catch (err) {
      console.error('Error setting timetable:', err);
      setMessage('❌ Failed to set timetable');
    }
  };

  return (
    <>
    <BackButton></BackButton>
    <div className="registration-container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h2>📅 Set Timetable</h2>
        {message && <div className="form-message">{message}</div>}

        <div className="form-group">
          <label>👩‍🏫 Select Teacher</label>
          <select name="teacher" value={data.teacher} onChange={handleTeacherChange} required>
            <option value="">-- Select Teacher --</option>
            {teachers.map((t) => (
              <option key={t._id} value={t.name}>{t.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>🎓 Standard</label>
          <select name="standard" value={data.standard} onChange={handleChange} required>
            <option value="">-- Select Standard --</option>
            {availableStandards.map((std, idx) => (
              <option key={idx} value={std}>{std}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>📚 Subject</label>
          <input
            type="text"
            name="subject"
            value={data.subject}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>🗓️ Day</label>
          <select name="day" value={data.day} onChange={handleChange} required>
            <option value="">-- Select Day --</option>
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
          </select>
        </div>

        <div className="form-group">
          <label>⏰ Period Number</label>
          <select name="periodNumber" value={data.periodNumber} onChange={handleChange} required>
            <option value="">-- Select Period --</option>
            {[1, 2, 3, 4, 5, 6].map(p => (
              <option key={p} value={p}>{`Period ${p}`}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit-btn">📌 Set Timetable</button>
      </form>
    </div></>
  );
};

export default SetTimetable;
