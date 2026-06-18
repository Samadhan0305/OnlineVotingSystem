import React, { useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

function AddElection() {
  const [electionName, setElectionName] = useState("");
  const [endDate, setEndDate] = useState("");

let app = process.env.REACT_APP_API_URL;

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(`${app}/addElection`, {
        electionName: electionName,
        endDate: endDate
      })
      .then(() => {
        alert("Election Added Successfully ✅");
        setElectionName("");
        setEndDate("");
      })
      .catch(() => {
        alert("Error adding election ❌");
      });
  };

  return (
    <>
      <AdminNavbar />

      <div style={{ width: "400px", margin: "80px auto" }}>
        <h2 className="text-center">ADD ELECTION</h2>

        <form onSubmit={handleSubmit}>

          {/* ✅ Election Name Dropdown */}
          <div className="mb-3">
            <label className="form-label">Election Name</label>
            <select
              className="form-select form-select-lg"
              value={electionName}
              onChange={(e) => setElectionName(e.target.value)}
              required
            >
              <option value="">Select Election</option>
              <option value="Lok Sabha Election">Lok Sabha Election</option>
              <option value="Vidhan Sabha Election">Vidhan Sabha Election</option>
              <option value="Municipal Election">Municipal Election</option>
              <option value="College Election">College Election</option>
            </select>
          </div>

          {/* ✅ End Date */}
          <div className="mb-3">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100">
            SUBMIT
          </button>
        </form>
      </div>
    </>
  );
}

export default AddElection;
