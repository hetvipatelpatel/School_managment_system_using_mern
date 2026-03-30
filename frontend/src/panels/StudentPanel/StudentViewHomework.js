import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BackButton1 from "./BackButton1";

const StudentViewHomework = () => {
    const [homeworks, setHomeworks] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const email = user?.email?.trim().toLowerCase();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/homework/student/${email}`)
            .then(res => setHomeworks(res.data))
            .catch(err => console.error(err));
    }, [email]);

    return (
      <><BackButton1></BackButton1>
        <div className="homework-container">
  <h2>📚 My Homework</h2>
  {homeworks.length === 0 ? (
    <p className="no-homework">No homework assigned</p>
  ) : (
    homeworks.map((hw, index) => (
      <div key={index} className="homework-card">
        <h4>{hw.subject}</h4>
        <p>{hw.homework}</p>
        <small className="homework-date">
          Date: {new Date(hw.date).toLocaleDateString()}
        </small>
      </div>
    ))
  )}
</div></>

    );
};

export default StudentViewHomework;
