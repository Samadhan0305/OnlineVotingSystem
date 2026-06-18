import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

export default function VoterDetails() {

  const [voters, setVoters] = useState([]);

   let app = process.env.REACT_APP_API_URL;

  useEffect(() => {
    loadVoters();
  }, []);

  const loadVoters = () => {
    axios.get(`${app}/voters`)
      .then(res => setVoters(res.data));
  };

  const approveVoter = (id) => {
    axios.put(`http://localhost:8080/approve/${id}`)
      .then(() => {
        alert("Voter Approved ✅");
        loadVoters();
      });
  };

  return (
    <>
      <AdminNavbar />

      <div className="container mt-4">
        <h3 className="text-center mb-4">VOTERS DETAILS</h3>

        <table className="table table-bordered text-center">
          <thead className="table-primary">
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>DOB</th>
              <th>Address</th>
              <th>Phone No</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {voters.map(v => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.firstname}</td>
                <td>{v.email}</td>
                <td>{v.dob}</td>
                <td>{v.address}</td>
                <td>{v.phone}</td>
                <td>
                  <span className={
                    v.status === "APPROVED"
                      ? "text-success fw-bold"
                      : "text-warning fw-bold"
                  }>
                    {v.status}
                  </span>
                </td>
                <td>
                  {v.status === "PENDING" && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => approveVoter(v.id)}
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </>
  );
}
