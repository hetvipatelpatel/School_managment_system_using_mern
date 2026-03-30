import React, { useState } from 'react';
import axios from 'axios';
import './style.css'
import BackButton from "./BackButton";

const AddTeacher = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    gender: '', dateOfBirth: '', address: '',
    qualification: '', experience: '', joiningDate: '',
    subjects: '', classesAssigned: '',
    basicSalary: '', bonus: '', deductions: ''
  });
  const [photo, setPhoto] = useState(null);
const [message, setMessage] = useState('');
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = e => setPhoto(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k,v]) => data.append(k, v));
    if (photo) data.append('photo', photo);
    try{
    const res = await axios.post('http://localhost:5000/api/teachers/add', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    alert(res.data.message);
    setForm({
      name: '', email: '', phone: '',
      gender: '', dateOfBirth: '', address: '',
      qualification: '', experience: '', joiningDate: '',
      subjects: '', classesAssigned: '',
      basicSalary: '', bonus: '', deductions: ''
    });
    setPhoto(null);
  }
  catch(err){
     alert("Add Teacher Axios Error:", err.response?.data || err.message);
  }
}
  

  return (
    <>
    <BackButton />


    <div className="registration-container">

      <form className="registration-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <h2>Add Teacher</h2>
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
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange} required>
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Qualification</label>
          <input name="qualification" value={form.qualification} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Experience (years)</label>
          <input type="number" name="experience" value={form.experience} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Joining Date</label>
          <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Subjects</label>
          <input name="subjects" value={form.subjects} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Classes Assigned (comma separated)</label>
          <input name="classesAssigned" value={form.classesAssigned} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Basic Salary</label>
          <input type="number" name="basicSalary" value={form.basicSalary} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Bonus</label>
          <input type="number" name="bonus" value={form.bonus} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Deductions</label>
          <input type="number" name="deductions" value={form.deductions} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Upload Photo</label>
          <input type="file" name="photo" accept="image/*" onChange={handleFileChange} required />
        </div>

        <button type="submit" className="submit-btn">Add Teacher</button>
      </form>
    </div></>
  );
};

export default AddTeacher;
