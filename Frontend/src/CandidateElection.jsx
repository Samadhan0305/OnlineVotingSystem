import React from 'react'
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdminNavbar from './AdminNavbar';
export default function CandidateElection() {
 const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState("");
  const navigate = useNavigate();

let app = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios.get(`${app}/elections`)
      .then(res => setElections(res.data))
      .catch(() => alert("Failed to load elections"));
  }, []);

  // const handleSubmit = () => {
  //   if (!selectedElection) {
  //     alert("Please select an election ❗");
  //     return;
  //   }

  //  navigate(`/results/${selectedElection}`);
  // };
  const handleSubmit = () => {
  if (!selectedElection) {
    alert("Please select an election ❗");
    return;
  }

  const selectedElectionObj = elections.find(
    e => e.id == selectedElection
  );

  navigate(`/results/${selectedElection}`, {
    state: {
      electionName: selectedElectionObj?.electionName
    }
  });
};


  return (
    <>
      
      <AdminNavbar></AdminNavbar>
      <div style={{ width: "400px", margin: "100px auto", textAlign: "center" }}>
        <h3>ELECTIONS</h3>

        <select
          className="form-select mb-4"
          value={selectedElection}
          onChange={(e) => setSelectedElection(e.target.value)}
        >
          <option value="">Select Election</option>
          {elections.map(e => (
            <option key={e.id} value={e.id}>
              {e.electionName}
            </option>
          ))}
        </select>

        <button className="btn btn-primary w-100" onClick={handleSubmit}>
          SUBMIT
        </button>
      </div>
    </>
  )
}
