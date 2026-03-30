import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './style1.css'; // Ensure this has consistent form styling
import BackButton1 from "./BackButton1";

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get email from localStorage (assuming it's saved after login)
    const storedUser = localStorage.getItem("user");
   
    const parsedUser = JSON.parse(storedUser);
    const email = parsedUser.email;

    console.log("Email from localStorage:", email); 

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/students/profile?email=${email}`);
        setStudent(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching student:", error);
        setLoading(false);
      }
    };

    fetchStudent();
  }, [email]);

  if (loading) return <p>Loading...</p>;
  if (!student) return <p>No student found</p>;  
  
  return (
    <><BackButton1></BackButton1>
    <div className="registration-container">
      <form className="registration-form">
        <h2>👩‍🎓 Student Profile</h2>
        <div className="form-group">
          <label>Photo</label>
          <img
            src={`http://localhost:5000/uploads/students/${student.photo}`}
            alt="Student"
            style={{ width: '150px', height: '150px', borderRadius: '8px', objectFit: 'cover' }}
          />
        </div>
        <div className="form-group">
          <label>Full Name</label>
          <input value={student.name} disabled />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input value={student.email} disabled />
        </div>

      

        <div className="form-group">
          <label>Gender</label>
          <input value={student.gender} disabled />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input value={new Date(student.dateOfBirth).toLocaleDateString()} disabled />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input value={student.address} disabled />
        </div>

        <div className="form-group">
          <label>Standard</label>
          <input value={student.standard} disabled />
        </div>

        <div className="form-group">
          <label>Total Fees</label>
          <input value={student.totalFees} disabled />
        </div>

        <div className="form-group">
          <label>Pending Fees</label>
          <input value={student.pendingFees} disabled />
        </div>

        <div className="form-group">
          <label>Fee Status</label>
          <input value={student.feeStatus} disabled />
        </div>

        <div className="form-group">
          <label>Parent Name</label>
          <input value={student.parentName} disabled />
        </div>

        <div className="form-group">
          <label>Parent Contact</label>
          <input value={student.parentContact} disabled />
        </div>

        

        <div className="form-group">
          <label>Birth Certificate</label>
          <a
            href={`http://localhost:5000/uploads/students/${student.birthCertificate}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Document
          </a>
        </div>
      </form>
    </div></>
  );
};

export default StudentProfile;
