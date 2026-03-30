import React, { useState, useEffect } from "react";
import axios from "axios";
import './style.css';
import {jsPDF} from 'jspdf'
import BackButton from "./BackButton";

export default function FeesUpdate() {
  const [standards] = useState([1, 2, 3, 4, 5,6,7,8,9,10]); // can be dynamic
  const [selectedStandard, setSelectedStandard] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [studentDetails, setStudentDetails] = useState(null);
  const [paidNow, setPaidNow] = useState("");

  useEffect(() => {
    if (selectedStandard) {
      axios.get(`http://localhost:5000/api/fees/students/${selectedStandard}`)
        .then(res => setStudents(res.data))
        .catch(err => console.error(err));
    }
  }, [selectedStandard]);

  const handleStudentChange = (email) => {
    setSelectedStudent(email);
    axios.get(`http://localhost:5000/api/fees/student/${email}`)
      .then(res => setStudentDetails(res.data))
      .catch(err => console.error(err));
  };

  const handleSubmit = () => {
    axios.put(`http://localhost:5000/api/fees/update`, {
      email: selectedStudent,
      paidNow: Number(paidNow)
    }).then(res => {
      alert("Fees updated successfully!");
      setStudentDetails(res.data.student);
      setPaidNow("");
    }).catch(err => {
      console.error(err);
      alert("Error updating fees");
    });
  };

const downloadReceipt = () => {
  if (!studentDetails) return;

  const doc = new jsPDF();

  // --- School Header ---
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("Siksha School", 70, 20); // Centered heading

  // Date
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const today = new Date().toLocaleDateString();
  doc.text(`Date: ${today}`, 160, 30); // top-right corner

  // --- Receipt Title ---
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("School Fees Receipt", 80, 50);

  // --- Student Info ---
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(`Student Name: ${studentDetails.name}`, 20, 70);
  doc.text(`Standard: ${studentDetails.standard}`, 20, 80);
  doc.text(`Email: ${studentDetails.email}`, 20, 90);

  // --- Fees Info ---
  doc.text("----- Fees Details -----", 20, 110);
  doc.text(`Total Fees: Rs. ${studentDetails.totalFees}`, 20, 125);
  doc.text(`Pending Fees: Rs. ${studentDetails.pendingFees}`, 20, 135);
  doc.text(`Status: ${studentDetails.feeStatus}`, 20, 145);

  // --- Footer ---
  doc.setFontSize(11);
  doc.text("This is a system-generated receipt. No signature required.", 20, 170);
  doc.text("Thank you for your payment!", 20, 185);

  // Save PDF
  doc.save(`Receipt_${studentDetails.name}.pdf`);
};


  return (
    <>
    <BackButton></BackButton>

    <div className="registration-container">
  <form className="registration-form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
    <h2>💰 Update Student Fees</h2>

    {/* Select Standard */}
    <div className="form-group">
      <label>🎓 Select Standard</label>
      <select 
        value={selectedStandard} 
        onChange={(e) => setSelectedStandard(e.target.value)} 
        required
      >
        <option value="">-- Select Standard --</option>
        {standards.map(std => (
          <option key={std} value={std}>{std}</option>
        ))}
      </select>
    </div>

    {/* Select Student */}
    {students.length > 0 && (
      <div className="form-group">
        <label>👩‍🎓 Select Student</label>
        <select 
          value={selectedStudent} 
          onChange={(e) => handleStudentChange(e.target.value)} 
          required
        >
          <option value="">-- Select Student --</option>
          {students.map(s => (
            <option key={s.email} value={s.email}>
              {s.name} ({s.email})
            </option>
          ))}
        </select>
      </div>
    )}

    {/* Student Details */}
    {studentDetails && (
      <>
        <div className="form-details">
          <p><b>💵 Total Fees:</b> {studentDetails.totalFees}</p>
          <p><b>📌 Pending Fees:</b> {studentDetails.pendingFees}</p>
          <p><b>✅ Status:</b> {studentDetails.feeStatus}</p>
        </div>

        {/* Enter Amount */}
        <div className="form-group">
          <label>💳 Amount Paid Now</label>
          <input
            type="number"
            value={paidNow}
            onChange={(e) => setPaidNow(e.target.value)}
            min="0"
            max={studentDetails.pendingFees}
            required
          />
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn">📌 Update Fees</button>
        <button type="button" className="submit-btn" onClick={downloadReceipt}>
                📄 Download Receipt
              </button>
      </>
    )}
  </form>
</div></>
  );
}
