import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "./BackButton";

const feeTable = {
  '1': 50000, '2': 55000, '3': 60000,
  '4': 65000, '5': 70000, '6': 75000,
  '7': 80000, '8': 85000, '9': 90000,
  '10': 95000
};

const UpdateStudentModal = ({ student, onClose, onUpdate }) => {
  const [form, setForm] = useState({
    name: student.name,
    standard: student.standard,
    parentName: student.parentName,
    parentContact: student.parentContact,
  });

  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");
  const [fees, setFees] = useState(feeTable[student.standard]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "standard") {
      setFees(feeTable[value] || 0);
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === "photo") setPhoto(files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (photo) formData.append("photo", photo);

      const response = await axios.put(`http://localhost:5000/api/students/update/${student._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      onUpdate(response.data.student);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  return (
 <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="modal-header">
              <h5 className="modal-title">Update Student</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="form-group mb-2">
                <label className="form-label">Name</label>
                <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Email (Read Only)</label>
                <input className="form-control" value={form.email} disabled />
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Standard</label>
                <select className="form-control" name="standard" value={form.standard} onChange={handleChange} required>
                  <option value="">Select</option>
                  {Object.keys(feeTable).map((std) => (
                    <option key={std} value={std}>{std}</option>
                  ))}
                </select>
              </div>

       

              <div className="form-group mb-2">
                <label className="form-label">Parent Name</label>
                <input className="form-control" name="parentName" value={form.parentName} onChange={handleChange} required />
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Parent Contact</label>
                <input className="form-control" name="parentContact" value={form.parentContact} onChange={handleChange} required />
              </div>
                <div className="form-group mb-2">
                  <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      className="form-control"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                  </div>



              <div className="form-group mb-2">
                <label className="form-label">New Photo</label>
                <input type="file" className="form-control" name="photo" accept="image/*" onChange={handleFileChange} />
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Birth Certificate (Not Editable)</label>
                <a href={`http://localhost:5000${student.birthCertificate}`} target="_blank" rel="noopener noreferrer">
                  View Birth Certificate
                </a>
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Total Fees</label>
                <input type="text" className="form-control" value={fees} readOnly />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary" type="submit">Update Student</button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  
  );
  
};

export default UpdateStudentModal;
