import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style2.css";
import BackButton2 from "./BackButton2";

function TeacherSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [teacherName, setTeacherName] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const email = user?.email?.trim().toLowerCase();

        if (!email) {
          throw new Error("Email not found in localStorage");
        }

        // First get teacher details
        const teacherRes = await axios.get(
          `http://localhost:5000/api/teachers/profile?email=${email}`
        );
        
        if (!teacherRes.data) {
          throw new Error("Teacher data not found");
        }
        
        setTeacherName(teacherRes.data.teacher);

        // Then get schedule using teacher's name
        const scheduleRes = await axios.get(
          `http://localhost:5000/api/timetable/teacher/${email}`
        );
        
        if (!scheduleRes.data) {
          throw new Error("Schedule data not found");
        }
        
        setSchedule(scheduleRes.data);
      } catch (err) {
        console.error("Error fetching teacher schedule:", err);
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Group schedule by day
  const groupedSchedule = schedule.reduce((acc, entry) => {
    if (!acc[entry.day]) {
      acc[entry.day] = [];
    }
    acc[entry.day].push(entry);
    return acc;
  }, {});

  const daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  if (loading) return <div className="loading">Loading schedule...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!schedule || schedule.length === 0) return <div className="no-schedule">No schedule found</div>;

  return (
    <>
    <BackButton2></BackButton2>
    <div className="schedule-container">
      <h2 className="schedule-header">📚 Teaching Schedule for {teacherName}</h2>
      
      <div className="schedule-days">
        {daysOrder.map(day => (
          groupedSchedule[day] && (
            <div key={day} className="day-schedule">
              <h3 className="day-title">{day}</h3>
              <div className="periods-list">
                {groupedSchedule[day]
                  .sort((a, b) => a.periodNumber - b.periodNumber)
                  .map((lecture, index) => (
                    <div key={index} className="lecture-card">
                      <div className="period-info">
                        <span className="period-number">Period {lecture.periodNumber}</span>
                      </div>
                      <div className="lecture-details">
                        <span className="class-standard">Class {lecture.standard}</span>

                      </div>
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

export default TeacherSchedule;