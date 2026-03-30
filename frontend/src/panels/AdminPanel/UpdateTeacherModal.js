import React, { useState } from 'react';
import axios from 'axios';
import './style.css';
import BackButton from "./BackButton";

const UpdateTeacherModal = ({ teacher, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: teacher.name || "",
    email: teacher.email || "",
    basicSalary: teacher.basicSalary || "",
    deductions: teacher.deductions || "",
    bonus: teacher.bonus || ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/teachers/update/${teacher._id}`,
        form
      );
      alert("Teacher updated successfully");
    if (onSuccess) onSuccess();    
      onClose();
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed");
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3 className="text-center mb-3">Update Teacher</h3>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="form-control"
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="form-control"
            />
          </div>

          {/* Salary */}
          <div className="form-group">
            <label htmlFor="salary">Salary</label>
            <input
              id="basicSalary"
              type="number"
              name="basicSalary"
              value={form.basicSalary}
              onChange={handleChange}
              placeholder="Salary"
              className="form-control"
            />
          </div>

          {/* Deduction */}
          <div className="form-group">
            <label htmlFor="deduction">Deduction</label>
            <input
              id="deductions"
              type="number"
              name="deductions"
              value={form.deductions}
              onChange={handleChange}
              placeholder="Deduction"
              className="form-control"
            />
          </div>

          {/* Bonus */}
          <div className="form-group">
            <label htmlFor="bonus">Bonus</label>
            <input
              id="bonus"
              type="number"
              name="bonus"
              value={form.bonus}
              onChange={handleChange}
              placeholder="Bonus"
              className="form-control"
            />
          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-between mt-3">
            <button type="submit" className="btn btn-primary">
              Update
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.3)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
const modal = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "600px",
};

export default UpdateTeacherModal;
