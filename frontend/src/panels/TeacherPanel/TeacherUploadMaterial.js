import React, { useState, useEffect } from "react";
import axios from "axios";
import './style2.css'
import '../AdminPanel/style.css'
import BackButton2 from "./BackButton2";

export default function TeacherUploadMaterial() {
  const [standards, setStandards] = useState([]);
  const [selectedStandard, setSelectedStandard] = useState("");
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  
        const user = JSON.parse(localStorage.getItem("user"));
        const teacherEmail = user?.email?.trim().toLowerCase();

  useEffect(() => {
    if (teacherEmail) {
      axios.get(`http://localhost:5000/api/teachers/my-standards/${teacherEmail}`)
        .then(res => {
          setStandards(res.data.classesAssigned || []);
          
        })
        .catch(err => console.error(err));
    }
  }, [teacherEmail]);
    useEffect(() => {
    if (teacherEmail) {
      axios.get(`http://localhost:5000/api/teachers/profile?email=${teacherEmail}`)
        .then(res => {
          setSubject(res.data.subjects || []);
          
        })
        .catch(err => console.error(err));
    }
  }, [teacherEmail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStandard) {
      alert("Please select a standard");
      return;
    }
    if (!title || !file) {
      alert("Please enter a title and choose a file");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("standard", selectedStandard);
    formData.append("subject", subject);
    formData.append("file", file);
    formData.append("teacherEmail", teacherEmail);

    try {
      const res=await axios.post("http://localhost:5000/api/materials/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
        setMsg(res.data?.message || "Saved!");   
 } catch (err) {
      console.error("Error uploading material", err);
      setMsg(err.response?.data?.message || "Failed to upload material");

    }
  };

  return (
    <>
    <BackButton2></BackButton2>
    <div className="upload-form-container">
  <h2>📤 Upload File</h2>
  <form onSubmit={handleSubmit} className="upload-form">
    
    <label>Title:</label>
    <input 
      type="text" 
      value={title} 
      onChange={e => setTitle(e.target.value)} 
      required 
    />

    <label>Standard:</label>
    <select 
      value={selectedStandard} 
      onChange={e => setSelectedStandard(e.target.value)} 
      required
    >
      <option value="">Select Standard</option>
      {standards.map((std, i) => (
        <option key={i} value={std}>{std}</option>
      ))}
    </select>

    <label>Subject:</label>
    <input 
      type="text" 
      value={subject} 
      onChange={e => setSubject(e.target.value)} 
      disabled 
    />

    <label>File:</label>
    <input 
      type="file" 
      onChange={e => setFile(e.target.files[0])} 
      required
    />

    <button type="submit">Upload 📂</button>
        {msg && <p className="form-message">{msg}</p>}

  </form>
</div></>

  );
}