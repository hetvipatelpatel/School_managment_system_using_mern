import React, { useEffect, useState } from "react";
import axios from "axios";
import UpdateTimetableModal from "./UpdateTimetableModal";
import BackButton from "./BackButton";

const ViewTimetable = () => {
  const [timetables, setTimetables] = useState([]);
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchTimetables = async () => {
    const res = await axios.get("http://localhost:5000/api/timetable/all");
    setTimetables(res.data);
  };

  useEffect(() => {
    fetchTimetables();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this timetable?")) {
      await axios.delete(`http://localhost:5000/api/timetable/delete/${id}`);
      fetchTimetables();
    }
  };

  const grouped = timetables
    .filter((t) =>
      t.standard.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .reduce((acc, t) => {
      const std = t.standard;
      if (!acc[std]) acc[std] = [];
      acc[std].push(t);
      return acc;
    }, {});

  return (
    <>
    <BackButton></BackButton>
    <div className="container mt-4">
      <h2>Timetable</h2>

      <input
        type="text"
        placeholder="Search by standard"
        className="form-control mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {Object.keys(grouped).map((std) => (
        <div key={std}>
          <h4>Standard: {std}</h4>
          <div className="row">
            {grouped[std].map((entry) => (
              <div key={entry._id} className="col-md-4 mb-4">
                <div className="card shadow">
                  <div className="card-body">
                    <h5 className="card-title">Day: {entry.day}</h5>
                    <p className="card-text">
                      <strong>Standard:</strong> {entry.standard}<br />
                      <strong>Subject:</strong> {entry.subject}<br />
                      <strong>Teacher:</strong>{ typeof entry.teacher === "object"
                                                  ? entry.teacher.name
                                                  : entry.teacher
                                                  }<br />
                      <strong>Period Number:</strong> {entry.periodNumber}
                    </p>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => setSelected(entry)}
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(entry._id)}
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
        <UpdateTimetableModal
          timetable={selected}
          onClose={() => setSelected(null)}
          onSuccess={fetchTimetables}
        />
      )}
    </div></>
  );
};

export default ViewTimetable;
