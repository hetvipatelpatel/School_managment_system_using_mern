import React, { useState } from 'react';
import './style.css';
import BackButton from "./BackButton";
const feeTable = {
  '1': 50000, '2': 55000, '3': 60000, '4': 65000, '5': 70000,
  '6': 75000, '7': 80000, '8': 85000, '9': 90000, '10': 95000,
};

const AddStudent = () => {
  const [form, setForm] = useState({
    name: '', email: '', standard: '', dateOfBirth: '',
    parentName: '', parentContact: '',address:'',gender:''
  });
  const [files, setFiles] = useState({ photo: null, birthCertificate: null });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };


  const standardAgeRanges = {
  '1': [6, 7],
  '2': [7, 8],
  '3': [8, 9],
  '4': [9, 10],
  '5': [10, 11],
  '6': [11, 12],
  '7': [12, 13],
  '8': [13, 14],
  '9': [14, 15],
  '10': [15, 16],
};

    const getMinMaxDate = (std) => {
    if (!std || !standardAgeRanges[std]) return {};
    const [minAge, maxAge] = standardAgeRanges[std];
    const currentYear = new Date().getFullYear();

    const maxDate = new Date(currentYear - minAge, 11, 31); // Dec 31
    const minDate = new Date(currentYear - maxAge, 0, 1); // Jan 1

    return {
      min: minDate.toISOString().split('T')[0],
      max: maxDate.toISOString().split('T')[0]
    };
  };
   const { min, max } = getMinMaxDate(form.standard);
  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    data.append('photo', files.photo);
    data.append('birthCertificate', files.birthCertificate);

    try {
      const res = await fetch('http://localhost:5000/api/students/add', {
        method: 'POST',
        body: data
      });
      const result = await res.json();
      if (res.ok) {
        setMessage('✅ Student Registered Successfully!');
        setForm({ name: '', email: '', standard: '', dateOfBirth: '', parentName: '', parentContact: '' ,address:'',gender:''});
        setFiles({ photo: null, birthCertificate: null });
      } else {
        setMessage(result.message || '❌ Failed to register.');
      }
    } catch {
      // if (err.response && err.response.data.error) {
      //   alert("Error: " + err.response.data.error);  // <-- Show backend validation error
      // } else {
      //   alert("Something went wrong!");
      setMessage('❌ Server error. Try again later.');
      
      }
    
  };

  return (<>
    <BackButton />
    <div className="registration-container">
      <form className="registration-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <h2>Student Registration</h2>
        {message && <div className="form-message">{message}</div>}

        <div className="form-group">
          <label>Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Standard</label>
          <select name="standard" value={form.standard} onChange={handleChange} required>
            <option value="">Select</option>
            {Object.keys(feeTable).map((std) => (
              <option key={std} value={std}>Standard {std}</option>
            ))}
          </select>
        </div>

       <div className="form-group">
          <label >Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
           
            min={min}
            max={max}
            required
          />
        </div>

        <div className="form-group">
          <label>Parent's Name</label>
          <input name="parentName" value={form.parentName} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Parent's Contact</label>
          <input name="parentContact" value={form.parentContact} onChange={handleChange} required />
        </div>
        <div className="form-group">
  <label>Address</label>
  <input
    type="text"
    name="address"
    value={form.address}
    onChange={handleChange}
    required
  />
</div>

<div className="form-group">
  <label>Gender</label>
  <select
    name="gender"
    className="form-control"
    value={form.gender}
    onChange={handleChange}
    required>
    <option value="">Select</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
    <option value="Other">Other</option>
  </select>
</div>

        <div className="form-group">
          <label>Student Photo</label>
          <input type="file" name="photo" accept="image/*" onChange={handleFileChange} required />
        </div>

        <div className="form-group">
          <label>Birth Certificate</label>
          <input type="file" name="birthCertificate" accept="application/pdf,image/*" onChange={handleFileChange} required />
        </div>

        <div className="form-group">
          <label>Total Fees</label>
          <input value={feeTable[form.standard] || ''} readOnly />
        </div>

        <button type="submit" className="submit-btn">Register Student</button>
      </form>
    </div></>
  );
};

export default AddStudent;
