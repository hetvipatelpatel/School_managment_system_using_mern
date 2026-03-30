import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style1.css"; // Create this CSS file
import BackButton1 from "./BackButton1";

function StudentTimetable() {
  const [standard, setStandard] = useState(null);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const email = user?.email?.trim().toLowerCase();

        if (!email) {
          console.error("❌ Email not found in localStorage");
          setLoading(false);
          return;
        }

        const studentRes = await axios.get(`http://localhost:5000/api/students/profile?email=${email}`);
        const student = studentRes.data;
        const std = String(student.standard).trim();
        setStandard(std);

        const timetableRes = await axios.get(`http://localhost:5000/api/timetable/standard/${std}`);
        setTimetable(timetableRes.data);
      } catch (err) {
        console.error("🚨 Error fetching student/timetable:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

 

  const daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const groupedTimetable = timetable.reduce((acc, entry) => {
  if (!acc[entry.day]) acc[entry.day] = [];
  acc[entry.day].push(entry);
  return acc;
}, {});
  if (loading) return <div className="loading">Loading timetable...</div>;
  if (!timetable || timetable.length === 0) return <div className="no-timetable">No timetable found</div>;

return (
  <><BackButton1></BackButton1>
  <div className="timetable-container">
    <h2 className="timetable-header">📅 Timetable for Class {standard}</h2>

    <div className="timetable-grid">
      {daysOrder.map(day => (
        groupedTimetable[day] && (
          <div key={day} className="day-column">
            <h3 className="day-header">{day}</h3>
            <div className="periods-container">
              {groupedTimetable[day]
                // 🔹 Sort by standard first, then day, then period
                .sort((a, b) => {
                  // Ensure numeric comparison for standard
                  const stdA = Number(a.standard) || 0;
                  const stdB = Number(b.standard) || 0;
                  if (stdA !== stdB) return stdA - stdB;

                  // Order by day according to daysOrder
                  const dayIndexA = daysOrder.indexOf(a.day);
                  const dayIndexB = daysOrder.indexOf(b.day);
                  if (dayIndexA !== dayIndexB) return dayIndexA - dayIndexB;

                  // Finally order by period number
                  return a.periodNumber - b.periodNumber;
                })
                .map((entry, index) => (
                  <div key={index} className="period-card">
                    <div className="period-number">Period {entry.periodNumber}</div>
                    <div className="subject">{entry.subject}</div>
                    <div className="teacher">{entry.teacher}</div>
                  </div>
                ))}
            </div>
          </div>
        )
      ))}
    </div>
  </div></>
);

}

export default StudentTimetable;
