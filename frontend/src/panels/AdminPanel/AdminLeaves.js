import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";

function AdminLeaves() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    const res = await axios.get("http://localhost:5000/api/leaves/all");
    setLeaves(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/leaves/update/${id}`, { status });
    fetchLeaves();
  };

  return (

  <>
    <BackButton></BackButton>
      <h2>📋 All Leave Requests</h2>
      <div className="leave-list">
        {leaves.map((leave) => (
          <div key={leave._id} className="leave-card">
            <p><b>👨‍🏫 Teacher:</b> {leave.teacherEmail}</p>
            <p><b>📅 From:</b> {new Date(leave.startDate).toDateString()}</p>
            <p><b>📅 To:</b> {new Date(leave.endDate).toDateString()}</p>
            <p><b>📝 Reason:</b> {leave.reason}</p>
            <p><b>⚡ Status:</b> <span className={`status ${leave.status.toLowerCase()}`}>{leave.status}</span></p>

            {leave.status === "Pending" && (
              <div className="btn-group">
                <button className="approve-btn" onClick={() => updateStatus(leave._id, "Approved")}>
                  ✅ Approve
                </button>
                <button className="reject-btn" onClick={() => updateStatus(leave._id, "Rejected")}>
                  ❌ Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminLeaves;
