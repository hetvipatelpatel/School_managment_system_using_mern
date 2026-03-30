import React, { useState } from 'react';
import axios from 'axios';
import BackButton from "./BackButton";

const UpdateTimetableModal = ({ timetable, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    day: timetable.day,
    periodNumber: timetable.periodNumber,
  });

  const [error, setError] = useState(""); // 🔹 store error message

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // reset error before request
    try {
      const res = await axios.put(
        `http://localhost:5000/api/timetable/update/${timetable._id}`,
        form
      );
      alert(res.data.message); // success
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Update failed!");
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3 className="text-center mb-3">Update Timetable</h3>

        {/* 🔹 Error alert box */}
        {error && (
          <div className="alert alert-danger text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-2">
            <label>Day</label>
            <input
              type="text"
              name="day"
              value={form.day}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group mb-2">
            <label>Period Number</label>
            <input
              type="number"
              name="periodNumber"
              value={form.periodNumber}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-success">Update</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default UpdateTimetableModal;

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
