import React, { useState } from "react";
import axios from "axios";
import './style2.css'
import '../AdminPanel/style.css'
import BackButton2 from "./BackButton2";

function TeacherLeaveForm() {
  const [startDate, setFromDate] = useState("");
  const [endDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
    const [msg, setMsg] = useState("");
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    const teacherEmail = user?.email;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // ✅ Condition 1: Only future dates
    if (start < today) {
      alert("Leave can only be applied for future dates.");
      return;
    }

    // ✅ Condition 2: Max 3 days
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1; 
    if (diffDays > 3) {
      alert("Leave duration exceeds 3 days. Please meet the admin.");
      return;
    }
    try {
      const res=await axios.post("http://localhost:5000/api/leaves/apply", {
        teacherEmail,
        startDate,
        endDate,
        reason
      });
      setMsg(res.data?.message || "Saved!");
    } catch (err) {
console.error(e);
      setMsg(e.response?.data?.message || "Failed to send leave");
    }
  };

  return (
    <>
    <BackButton2></BackButton2>
    <div className="registration-container">
  <form className="registration-form" onSubmit={handleSubmit}>
    <h2>🌴 Apply for Leave</h2>

    {/* From Date */}
    <div className="form-group">
      <label>📅 From Date</label>
      <input
        type="date"
        value={startDate}
        onChange={(e) => setFromDate(e.target.value)}
        required
      />
    </div>

    {/* To Date */}
    <div className="form-group">
      <label>📆 To Date</label>
      <input
        type="date"
        value={endDate}
        onChange={(e) => setToDate(e.target.value)}
        required
      />
    </div>

    {/* Reason */}
    <div className="form-group">
      <label>✍️ Reason</label>
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Enter reason for leave"
        required
      />
    </div>

    {/* Submit */}
    <button type="submit" className="submit-btn">
      📌 Apply for Leave
    </button>

    {/* Message */}
    {msg && <p className="form-message">{msg}</p>}
  </form>
</div></>

  );
}

export default TeacherLeaveForm;
