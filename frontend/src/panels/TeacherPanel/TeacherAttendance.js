// src/panels/TeacherPanel/TeacherAttendance.jsx
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import './style2.css'
import '../AdminPanel/style.css'
import BackButton2 from "./BackButton2";

function isoToday() {
  const d = new Date();
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

const TeacherAttendance = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const teacherEmail = user?.email;

  const [meta, setMeta] = useState({ classesAssigned: [], subjects: "", name: "" });
  const [standard, setStandard] = useState("");
  const [subject, setSubject] = useState(""); // single subject
  const [date, setDate] = useState(isoToday());
  const [periods, setPeriods] = useState([]); // [{periodNumber, subject}]
  const [periodNumber, setPeriodNumber] = useState("");
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const canSubmit = useMemo(
    () =>
      teacherEmail &&
      standard &&
      subject &&
      (periods.length === 0 || periodNumber) && // if API returns periods, require selection
      Object.keys(marks).length === students.length,
    [teacherEmail, standard, subject, periodNumber, periods, marks, students]
  );

  // 1) Load teacher meta (classesAssigned + single subject)
  useEffect(() => {
    const fetchMeta = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5000/api/attendance/teacher/profile`, {
          params: { email: teacherEmail }
        });
        setMeta(res.data || { classesAssigned: [], subjects: "", name: "" });
        setSubject(res.data?.subjects || "");
      } catch (e) {
        console.error(e);
        setMeta({ classesAssigned: [], subjects: "", name: "" });
      } finally {
        setLoading(false);
      }
    };
    if (teacherEmail) fetchMeta();
  }, [teacherEmail]);

  // 2) Load periods for the selected date + standard that this teacher teaches
  useEffect(() => {
    const fetchPeriods = async () => {
      setPeriods([]);
      setPeriodNumber("");
      if (!standard || !date || !teacherEmail) return;
      try {
        const res = await axios.get(`http://localhost:5000/api/attendance/periods`, {
          params: { email: teacherEmail, standard, date }
        });
        setPeriods(res.data || []);
      } catch (e) {
        console.error(e);
        setPeriods([]);
      }
    };
    fetchPeriods();
  }, [teacherEmail, standard, date]);

  // 3) When standard changes, load students of that standard
  useEffect(() => {
    const fetchStudents = async () => {
      if (!standard) return;
      try {
        const res = await axios.get(`http://localhost:5000/api/attendance/students`, {
          params: { standard }
        });
        setStudents(res.data || []);
        const preset = {};
        (res.data || []).forEach(s => { preset[s.email] = "Present"; });
        setMarks(preset);
      } catch (e) {
        console.error(e);
        setStudents([]);
        setMarks({});
      }
    };
    fetchStudents();
  }, [standard]);

  const toggleStatus = (studentEmail, status) => {
    setMarks(prev => ({ ...prev, [studentEmail]: status }));
  };

  const submitAttendance = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const records = students.map(s => ({
        studentEmail: s.email,
        status: marks[s.email] || "Present"
      }));

      const payload = {
        date,
        standard,
        teacherEmail,
        periodNumber: periods.length ? Number(periodNumber) : undefined,
        records
      };

      const res = await axios.post(`http://localhost:5000/api/attendance/mark`, payload);
      setMsg(res.data?.message || "Saved!");
    } catch (e) {
      console.error(e);
      setMsg(e.response?.data?.message || "Failed to save attendance");
    }
  };

  return (
    <>    <BackButton2></BackButton2>

    <div className="registration-container">
  <form className="registration-form" onSubmit= {  submitAttendance }>
    <h2>📝 Mark Attendance</h2>

    {/* Date */}
    <div className="form-group">
      <label>📅 Date</label>
      <input 
        type="date" 
        value={date} 
        onChange={e => setDate(e.target.value)} 
        required 
      />
    </div>

    {/* Standard */}
    <div className="form-group">
      <label>🎓 Standard</label>
      <select value={standard} onChange={e => setStandard(e.target.value)} required>
        <option value="">-- Select Standard --</option>
        {meta.classesAssigned?.map(std => (
          <option key={std} value={std}>{std}</option>
        ))}
      </select>
    </div>

    {/* Subject */}
    <div className="form-group">
      <label>📖 Subject</label>
      <input type="text" value={subject} readOnly />
    </div>

    {/* Period */}
    <div className="form-group">
      <label>⏰ Period</label>
      {periods.length ? (
        <select 
          value={periodNumber} 
          onChange={e => setPeriodNumber(e.target.value)} 
          required
        >
          <option value="">-- Select Period --</option>
          {periods.map(p => (
            <option key={p.periodNumber} value={p.periodNumber}>
              Period {p.periodNumber} ({p.subject})
            </option>
          ))}
        </select>
      ) : (
        <span>No lecture for this date/standard.</span>
      )}
    </div>

    {/* Students */}
    <h3>👩‍🎓 Students</h3>
    {!students.length && standard && (
      <p>No students found for standard {standard}</p>
    )}

    {!!students.length && (
      <table className="styled-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Email</th>
            <th>✅ Present</th>
            <th>❌ Absent</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={s.email}>
              <td>{idx + 1}</td>
              <td>{s.name || "-"}</td>
              <td>{s.email}</td>
              <td>
                <input
                  type="radio"
                  name={`att-${s.email}`}
                  checked={marks[s.email] === "Present"}
                  onChange={() => toggleStatus(s.email, "Present")}
                />
              </td>
              <td>
                <input
                  type="radio"
                  name={`att-${s.email}`}
                  checked={marks[s.email] === "Absent"}
                  onChange={() => toggleStatus(s.email, "Absent")}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}

    {/* Submit */}
    <button type="submit" className="submit-btn" disabled={!canSubmit || loading}>
      {loading ? "💾 Saving..." : "📌 Save Attendance"}
    </button>

    {/* Message */}
    {msg && <p className="form-message">{msg}</p>}
  </form>
</div></>

  );
};

export default TeacherAttendance;
