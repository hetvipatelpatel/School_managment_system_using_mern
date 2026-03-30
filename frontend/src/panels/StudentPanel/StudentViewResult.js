import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton1 from "./BackButton1";

export default function StudentViewResult() {
  const [results, setResults] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const email = user?.email?.trim().toLowerCase();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/results/student/${email}`);
        setResults(res.data);
      } catch (err) {
        console.error(err);
        alert("Error fetching results");
      }
    };
    fetchResults();
  }, [email]);

  return (
    <><BackButton1></BackButton1>
    <div className="results-container">
  <h2>My Exam Results</h2>
  {results.length === 0 ? (
    <p className="no-results">No results found.</p>
  ) : (
    <table className="results-table">
      <thead>
        <tr>
          <th>Subject</th>
          <th>Exam Name</th>
          <th>Total Marks</th>
          <th>Passing Marks</th>
          <th>Marks</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {results.map((r, idx) => {
          const isPass = r.marks >= 33;
          return (
            <tr key={idx} className={isPass ? "pass-row" : "fail-row"}>
              <td>{r.subject}</td>
              <td>{r.examname}</td>
              <td>100</td>
              <td>33</td>
              <td>{r.marks}</td>
              <td className={isPass ? "pass" : "fail"}>
                {isPass ? "Pass ✅" : "Fail ❌"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  )}
</div></>

  );
}
