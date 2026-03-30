import React, { useState, useEffect } from "react";
import axios from "axios";
import './style2.css'
import '../AdminPanel/style.css'
import BackButton2 from "./BackButton2";

export default function TeacherUploadResult() {
  const [classes, setClasses] = useState([]);
  const [selectedStandard, setSelectedStandard] = useState("");
  const [examname, setExamname] = useState("");
  const [subject, setSubject] = useState("");
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
    const [msg, setMsg] = useState("");
  
  const user = JSON.parse(localStorage.getItem("user"));
  const teacherEmail = user?.email?.trim().toLowerCase();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/teachers/profile?email=${teacherEmail}`)
      .then(res => {
        setClasses(res.data.classesAssigned || []);
        setSubject(res.data.subjects||[])
      })
      .catch(err => console.error(err));
  }, [teacherEmail]);

  const fetchStudents = () => {
    if (!selectedStandard) return;
    axios.get(`http://localhost:5000/api/results/students/${teacherEmail}/${selectedStandard}`)
      .then(res => {
        setStudents(res.data);
        const initialMarks = {};
        res.data.forEach(s => initialMarks[s._id] = "");
        setMarks(initialMarks);
      })
      .catch(err => console.error(err));
  };

  const handleMarksChange = (id, value) => {
    setMarks(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const resultsData = students.map(s => ({
      studentId: s._id,
      studentName: s.name,
      marks: marks[s._id]
    }));
    try {
      const res=await axios.post("http://localhost:5000/api/results/upload",  {
      results: resultsData,
      teacherEmail,
      subject,
      examname:examname,
      standard: selectedStandard})
      setMsg(res.data?.message || "Saved!");   
 } catch (err) {
      console.error("Error uploading result", err);
      setMsg(err.response?.data?.message || "Failed to upload result");

    }
  }
  //   try{
  //   axios.post("http://localhost:5000/api/results/upload", {
  //     results: resultsData,
  //     teacherEmail,
  //     subject,
  //     examname:examname,
  //     standard: selectedStandard
  //   })}
  //   catch(){
  //     .then(res => {
  //       alert(res.data.message);
  //     })
  //     .catch(err => console.error(err));}
  // };

  return (
    <>
    <BackButton2></BackButton2>
    <div className="exam-results-container">
  <h2>📊 Upload Exam Results</h2>

  <form className="exam-results-form" onSubmit={handleSubmit}>
    {/* Standard */}
    <label>Standard:</label>
    <div className="form-row">
      <select 
        value={selectedStandard} 
        onChange={(e) => setSelectedStandard(e.target.value)} 
        required
      >
        <option value="">Select Standard</option>
        {classes.map((std, i) => (
          <option key={i} value={std}>{std}</option>
        ))}
      </select>
      <button type="button" onClick={fetchStudents} className="fetch-btn">
        Fetch Students
      </button>
    </div>

    {/* Subject */}
    <label>Subject:</label>
    <input 
      type="text" 
      value={subject} 
      onChange={(e) => setSubject(e.target.value)} 
      disabled 
    />

    {/* Exam Name */}
    <label>Exam Name:</label>
    <select 
      value={examname} 
      onChange={(e) => setExamname(e.target.value)} 
      required
    >
      <option value="">-- Select Exam --</option>
      <option value="First Term Final Exam">First Term Final Exam</option>
      <option value="Second Term Final Exam">Second Term Final Exam</option>
    </select>

    {/* Students Table */}
    {students.length > 0 && (
      <div className="students-table">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Total Marks</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>100</td>
                <td>
                  <input
                    type="number"
                    value={marks[s._id] || ""}
                    onChange={(e) => handleMarksChange(s._id, e.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    <button type="submit" className="submit-btn">Submit Results ✅</button>
            {msg && <p className="form-message">{msg}</p>}

  </form>
</div></>

  );
}
