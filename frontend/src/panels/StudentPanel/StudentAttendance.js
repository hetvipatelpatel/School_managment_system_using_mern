import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton1 from "./BackButton1";

function StudentAttendance() {
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);

  // Get student email from localStorage (saved during login)
  const student = JSON.parse(localStorage.getItem("user"));
  const studentEmail = student?.email;

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/attendance/student/${studentEmail}`);
        setAttendance(res.data);
      } catch (error) {
        console.error("Error fetching attendance:", error);
      } finally {
        setLoading(false);
      }
    };

    if (studentEmail) fetchAttendance();
  }, [studentEmail]);

  if (loading) return <p>Loading attendance...</p>;

  return (
    <>
    <BackButton1></BackButton1>
        <div style={{ padding: "20px" }}>
      <h2>My Attendance</h2>
      {Object.keys(attendance).length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        Object.entries(attendance).map(([date, records]) => (
          <div
            key={date}
            style={{
              border: "1px solid #ccc",
              marginBottom: "15px",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{date}</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#eee" }}>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>Subject</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>Teacher</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>Status</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>periodNumber</th>
                </tr>
              </thead>
              <tbody>
                {records.map((rec, idx) => (
                  <tr key={idx}>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>{rec.subject}</td>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>{rec.teacherName}</td>
                    <td
                      style={{
                        border: "1px solid #ddd",
                        padding: "8px",
                        color: rec.status === "Present" ? "green" : "red",
                      }}
                    >
                      {rec.status}
                    </td>
                    <td style={{ border: "1px solid #ddd", padding: "8px" }}>{rec.periodNumber}</td>
                    
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      )}
    </div></>

  );
}

export default StudentAttendance;
