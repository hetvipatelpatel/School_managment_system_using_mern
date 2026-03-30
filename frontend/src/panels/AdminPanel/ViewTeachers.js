import React, { useEffect, useState } from "react";
import axios from "axios";
import UpdateTeacherModal from "./UpdateTeacherModal"; // You can implement this like UpdateStudentModal
import BackButton from "./BackButton";

const ViewTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:5000/api/teachers/all");
    setTeachers(res.data);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      await axios.delete(`http://localhost:5000/api/teachers/delete/${id}`);
      fetchTeachers();
    }
  };

  const groupedTeachers = teachers
    .filter((t) => t.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .reduce((acc, teacher) => {
      const subject = teacher.subjects || "General";
      if (!acc[subject]) acc[subject] = [];
      acc[subject].push(teacher);
      return acc;
    }, {});

  return (
    <>
    <BackButton></BackButton>
    <div className="container mt-4">
      <h2>All Teachers</h2>

      <input
        type="text"
        placeholder="Search by name"
        className="form-control mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {Object.keys(groupedTeachers).map((subject) => (
        <div key={subject}>
          <h4>Subject: {subject}</h4>
          <div className="row">
            {groupedTeachers[subject].map((teacher) => (
              <div key={teacher._id} className="col-md-4 mb-4">
                <div className="card shadow">
                  <img
                    src={`http://localhost:5000/uploads/teachers/${teacher.photo}`}
                    alt="Teacher"
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{teacher.name}</h5>
                    <p className="card-text">
                      <strong>Email:</strong> {teacher.email}<br />
                      <strong>Phone:</strong> {teacher.phone}<br />
                      <strong>Gender:</strong> {teacher.gender}<br />
                      <strong>DOB:</strong>{" "}
                      {new Date(teacher.dateOfBirth).toLocaleDateString()}<br />
                      <strong>Address:</strong> {teacher.address}<br />
                      <strong>Subjects:</strong> {teacher.subjects}<br />
                      <strong>Experience:</strong> {teacher.experience} years
                    </p>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => setSelected(teacher)}
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(teacher._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {selected && (
        <UpdateTeacherModal
          teacher={selected}
          onClose={() => setSelected(null)}
          onUpdate={fetchTeachers}
        />
      )}
    </div></>
  );
};

export default ViewTeachers;
