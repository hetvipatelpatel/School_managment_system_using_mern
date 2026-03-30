import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import "./style2.css";
import axios from "axios";
import BackButton2 from "./BackButton2";

const TeacherSalaryDetails = () => {
  const [salaryData, setSalaryData] = useState([]);
    const [teacher, setTeacher] = useState(null);
  
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      const email = parsedUser.email;

      console.log("Teacher Email from localStorage:", email);

      axios
        .get(`http://localhost:5000/api/teachers/profile?email=${email}`)
        .then((res) => {
            setTeacher(res.data);     
                   console.log("Teacher fetched:", res.data);
        })
        .catch((err) => {
          console.error("Error fetching teacher:", err);
        });
    } else {
      console.warn("No user found in localStorage");
    }
    if (teacher) {
      const yearlyBasic = teacher.basicSalary;
      const yearlyDeduction = teacher.deductions;
      const yearlyBonus = teacher.bonus;

      const monthlyBasic = yearlyBasic / 12;
      const monthlyDeduction = yearlyDeduction / 12;
      const monthlyBonus = yearlyBonus / 12;
      const monthlyNet = monthlyBasic - monthlyDeduction + monthlyBonus;

      // Prepare salary details for each month
      const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
      ];

      const details = months.map((m, idx) => ({
        month: m,
        basic: monthlyBasic.toFixed(2),
        deduction: monthlyDeduction.toFixed(2),
        bonus: monthlyBonus.toFixed(2),
        net: monthlyNet.toFixed(2),
      }));

      setSalaryData(details);
    }
  }, [teacher]);

  const downloadSalaryDetails = () => {
    if (!teacher) return;
    const doc = new jsPDF();

    // Header
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Siksha School", 70, 20);

    const today = new Date().toLocaleDateString();
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Date: ${today}`, 160, 30);

    // Title
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Salary Details", 85, 45);

    // Teacher Info
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Teacher Name: ${teacher.name}`, 20, 60);
    doc.text(`Subject: ${teacher.subjects}`, 20, 70);
    doc.text(`Email: ${teacher.email}`, 20, 80);

    // Salary Info
    const yearlyNet = teacher.basicSalary - teacher.deductions + teacher.bonus;

    doc.text("----- Monthly Salary Info -----", 20, 100);
    doc.text(`Monthly Basic Salary: Rs. ${teacher.basicSalary/12}`, 20, 115);
    doc.text(`Monthly Deductions: Rs. ${teacher.deductions/12}`, 20, 125);
    doc.text(`Monthly Bonus: Rs. ${teacher.bonus/12}`, 20, 135);
    doc.text("Monthly Net Salary: Rs. " + (yearlyNet / 12).toFixed(2), 20, 145);

    doc.text("----- Yearly Salary Info -----", 20, 170);
    doc.text(`Yearly Basic Salary: Rs. ${teacher.basicSalary}`, 20, 185);
    doc.text(`Yearly Deductions: Rs. ${teacher.deductions}`, 20, 195);
    doc.text(`Yearly Bonus: Rs. ${teacher.bonus}`, 20, 205);
    doc.text(`Net Yearly Salary: Rs. ${yearlyNet}`, 20, 215);


    // Footer
    doc.setFontSize(11);
    doc.text("This is a system-generated salary statement.", 20, 255);

    doc.save(`SalaryDetails_${teacher.name}.pdf`);
  };

  if (!teacher) {
    return <p>Loading...</p>;
  }

  const totalNet = salaryData.reduce((acc, s) => acc + parseFloat(s.net), 0);

  return (
    <>
    <BackButton2></BackButton2>
    <div className="salary-details">
      <h2>Salary Details</h2>
      <h3>Teacher: {teacher.name}</h3>

      <table>
        <thead>
          <tr>
            <th>Month</th>
            <th>Basic Salary</th>
            <th>Deduction</th>
            <th>Bonus</th>
            <th>Net Salary</th>
          </tr>
        </thead>
        <tbody>
          {salaryData.map((s, idx) => (
            <tr key={idx}>
              <td>{s.month}</td>
              <td>{s.basic}</td>
              <td>{s.deduction}</td>
              <td>{s.bonus}</td>
              <td>{s.net}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="summary">
        <p><b>Total Yearly Basic:</b> Rs. {teacher.basicSalary}</p>
        <p><b>Total Yearly Deduction:</b> Rs. {teacher.deductions}</p>
        <p><b>Total Yearly Bonus:</b> Rs. {teacher.bonus}</p>
        <p><b>Net Yearly Salary:</b> Rs. {totalNet.toFixed(2)}</p>
      </div>

      <button onClick={downloadSalaryDetails}>Download Salary Details</button>
    </div></>
  );
};

export default TeacherSalaryDetails;
