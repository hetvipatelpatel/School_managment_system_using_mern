import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BackButton1 from "./BackButton1";

const StudentMaterials = ({ studentId }) => {
  const [materials, setMaterials] = useState([]);
const storedUser = localStorage.getItem("user");
   
    const parsedUser = JSON.parse(storedUser);
    const email = parsedUser.email;
  useEffect(() => {
    axios.get(`http://localhost:5000/api/materials/student/${email}`)
      .then(res => setMaterials(res.data))
      .catch(err => console.error(err));
  }, [email]);

  return (
  <><BackButton1></BackButton1>
  <div className="materials-container">
  <h2>📘 Materials for You</h2>
  {materials.length === 0 ? (
    <p className="no-materials">No materials uploaded yet.</p>
  ) : (
    materials.map(mat => (
      <div key={mat._id} className="material-card">
        <h3>{mat.title}</h3>
        <p><strong>Subject:</strong> {mat.subject}</p>
        <a
          href={`http://localhost:5000/api/materials/download/${mat.filePath}`}
          target="_blank"
          rel="noopener noreferrer"
          className="download-btn"
        >
          ⬇️ Download
        </a>
      </div>
    ))
  )}
</div></>

  );
};

export default StudentMaterials;
