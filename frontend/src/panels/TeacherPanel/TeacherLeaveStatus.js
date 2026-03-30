import React, { useEffect, useState } from "react";
import axios from "axios";
import './style2.css'
import '../AdminPanel/style.css'
import BackButton2 from "./BackButton2";

function TeacherLeaveStatus() {
  const [leaves, setLeaves] = useState([]);
  
  useEffect(() => {
    const fetchLeaves = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const email = user?.email;
      const res = await axios.get(`http://localhost:5000/api/leaves/teacher?email=${email}`);
      setLeaves(res.data);
    };
    fetchLeaves();
  }, []);

  return (
    <>
    <BackButton2></BackButton2>
    <div className="leaves-container">
  <h2>🌴 My Leaves</h2>
  {leaves.map((leave) => (
    <div key={leave._id} className="leave-card">
      <p><b>📅 From:</b> {new Date(leave.startDate).toDateString()}</p>
      <p><b>📆 To:</b> {new Date(leave.endDate).toDateString()}</p>
      <p><b>✍️ Reason:</b> {leave.reason}</p>
      <p><b>📌 Status:</b> <span className={`status ${leave.status.toLowerCase()}`}>{leave.status}</span></p>
    </div>
  ))}
</div></>

  );
}

export default TeacherLeaveStatus;
