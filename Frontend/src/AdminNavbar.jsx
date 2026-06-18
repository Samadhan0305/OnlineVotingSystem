import React from "react";
import { useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/AdminLogin");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <span className="navbar-brand fw-bold">ONLINE ELECTION</span>

      <div className="collapse navbar-collapse justify-content-center">
        <ul className="navbar-nav gap-3">
          <li className="nav-item">
            <button className="btn btn-light" onClick={() => navigate("/AdminHome")}>
              HOME
            </button>
          </li>

          <li className="nav-item">
            <button className="btn btn-outline-light" onClick={() => navigate("/AddElection")}>
              ADD ELECTION
            </button>
          </li>

          <li className="nav-item">
            <button className="btn btn-outline-light" onClick={() => navigate("/AddCandidate")}>
              ADD CANDIDATE
            </button>
          </li>

          <li className="nav-item">
            <button className="btn btn-outline-light" onClick={() => navigate("/CandidateElection")}>
              VIEW RESULTS
            </button>
          </li>

          <li className="nav-item">
            <button className="btn btn-outline-light" onClick={() => navigate("/VoterDetails")}>
              VIEW VOTERS
            </button>
          </li>
        </ul>
      </div>

      <button className="btn btn-danger" onClick={logout}>
        LOGOUT
      </button>
    </nav>
  );
}
