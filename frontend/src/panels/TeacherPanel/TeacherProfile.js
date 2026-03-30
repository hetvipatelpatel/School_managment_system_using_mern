import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton2 from "./BackButton2";

const TeacherProfile = () => {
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
  }, []);

  if (!teacher) {
    return <p>Loading teacher profile...</p>;
  }

  return (
    <>
    <BackButton2></BackButton2>
    <div style={styles.profileContainer}>
      <h2 style={styles.title}>👩‍🏫 Teacher Profile</h2>
      <img
        src={`http://localhost:5000/uploads/teachers/${teacher.photo}`}
        alt="Teacher"
        style={styles.image}
      />
      <div style={styles.info}>
        <p><strong>Name:</strong> {teacher.name}</p>
        <p><strong>Email:</strong> {teacher.email}</p>
        <p><strong>Gender:</strong> {teacher.gender}</p>
        <p><strong>Date Of Birth:</strong> {teacher.dateOfBirth}</p>

        <p><strong>Mobile:</strong> {teacher.phone}</p>
        <p><strong>Address:</strong> {teacher.address}</p>
        <p><strong>Qualification:</strong> {teacher.qualification}</p>
        <p><strong>Experince:</strong> {teacher.experience}</p>
        <p><strong>Joining Date:</strong> {teacher.joiningDate}</p>

        <p><strong>Subjects:</strong> {teacher.subjects}</p>
        <p><strong>Standard:</strong> {teacher.classesAssigned.join(", ")}</p>
        <p><strong>Salary:</strong> ₹{teacher.basicSalary}</p>
        <p><strong>Salary:</strong> ₹{teacher.basicSalary}</p>
        <p><strong>Salary:</strong> ₹{teacher.basicSalary}</p>
        <p><strong>Bonus:</strong> ₹{teacher.bonus}</p>
        <p><strong>Deduction:</strong> ₹{teacher.deductions}</p>
        <p><strong>Net Salary:</strong> ₹{teacher.netSalary}</p>

        
      </div>
    </div></>
  );
};

const styles = {
  profileContainer: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  image: {
    display: "block",
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    margin: "0 auto 20px",
  },
  info: {
    fontSize: "16px",
    lineHeight: "1.6",
  },
};

export default TeacherProfile;
