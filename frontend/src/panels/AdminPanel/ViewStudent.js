import React, { useEffect, useState } from "react";
import axios from "axios";
import UpdateStudentModal from "./UpdateStudentModal";
import BackButton from "./BackButton";

const ViewStudent = () => {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id, feeStatus) => {
    if (feeStatus !== "Filled") {
      await axios.delete(`http://localhost:5000/api/students/delete/${id}`);
      fetchStudents();
    } else {
      alert("Can't delete. Fee is already filled.");
    }
  };

  const groupedStudents = students
    .filter((std) =>
      std.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .reduce((acc, student) => {
      const std = student.standard;
      if (!acc[std]) acc[std] = [];
      acc[std].push(student);
      return acc;
    }, {});

  return (
    <>
    <BackButton></BackButton>
    <div className="container mt-4">
      <h2>All Students</h2>

      <input
        type="text"
        placeholder="Search by name"
        className="form-control mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {Object.keys(groupedStudents)
        .sort((a, b) => a - b)
        .map((standard) => (
          <div key={standard}>
            <h4>Standard: {standard}</h4>
            <div className="row">
              {groupedStudents[standard].map((std) => (
                <div key={std._id} className="col-md-4 mb-4">
                  <div className="card shadow">
                    <img
                      src={`http://localhost:5000/uploads/students/${std.photo}`}
                      alt="pic"
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{std.name}</h5>
                      <p className="card-text">
                        <strong>Email:</strong> {std.email}<br />
                        <strong>Standard:</strong> {std.standard}<br />
                        <strong>Total Fees:</strong> {std.totalFees}<br />
                        <strong>Parent Name:</strong> {std.parentName}<br />
                        <strong>Parent Contact:</strong> {std.parentContact}<br />
                        <strong>Address:</strong> {std.address}
                        <strong>Gender:</strong> {std.gender}

                        <strong>Birth Certificate:</strong>{" "}
                        <a
                          href={`http://localhost:5000/uploads/students/${std.birthCertificate}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View
                        </a>
                      </p>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => setSelected(std)}
                      >
                        Update
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(std._id, std.feeStatus)}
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
        <UpdateStudentModal
          student={selected}
          onClose={() => setSelected(null)}
          onUpdate={fetchStudents}
        />
      )}
    </div></>
  );
};

export default ViewStudent;
