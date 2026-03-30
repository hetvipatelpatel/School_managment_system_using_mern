import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style2.css'
import '../AdminPanel/style.css'
import BackButton2 from "./BackButton2";

const TeacherSendHomework = () => {
    const [standard, setStandard] = useState('');
    const [subject, setSubject] = useState('');
    const [homework, setHomework] = useState('');
        const [msg, setMsg] = useState("");
    
    const [classesAssigned, setClassesAssigned] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const teacherEmail = user?.email?.trim().toLowerCase();


    useEffect(() => {
        // Fetch teacher's assigned classes & subject
        axios.get(`http://localhost:5000/api/teachers/profile?email=${teacherEmail}`)
            .then(res => {
                setClassesAssigned(res.data.classesAssigned || []);
                setSubject(res.data.subjects || '');
            })
            .catch(err => console.error(err));
    }, [teacherEmail]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res=await axios.post('http://localhost:5000/api/homework/send', {
                teacherEmail,
                standard,
                subject,
                homework
            });
      setMsg(res.data?.message || "Saved!");
            setHomework('');
        } catch (err) {
            console.error(err);
      setMsg(err.response?.data?.message || "Failed to send homewrok");
        }
    };

    return (
      <>     <BackButton2></BackButton2>   
      <div className="homework-form-container">
  <h2>✍️ Send Homework</h2>
  <form onSubmit={handleSubmit} className="homework-form">
    <label>Standard:</label>
    <select 
      value={standard} 
      onChange={(e) => setStandard(e.target.value)} 
      required
    >
      <option value="">Select Standard</option>
      {classesAssigned.map((cls, i) => (
        <option key={i} value={cls}>{cls}</option>
      ))}
    </select>

    <label>Subject:</label>
    <input 
      type="text" 
      value={subject} 
      readOnly 
    />

    <label>Homework:</label>
    <textarea 
      value={homework} 
      onChange={(e) => setHomework(e.target.value)} 
      required
    />

    <button type="submit">Send 📩</button>
        {msg && <p className="form-message">{msg}</p>}

  </form>
</div></>


    );
};

export default TeacherSendHomework;
