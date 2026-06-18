import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-5">
      <span className="navbar-brand fw-bold">ONLINE ELECTION</span>

      <div className="ms-auto">
        <button
  className="btn btn-outline-light btn-sm fw-semibold me-3 px-4 rounded-pill"
  onClick={() => navigate("/")}
>
  🏠 HOME
</button>

<button
  className="btn btn-outline-danger btn-sm fw-semibold me-3 px-4 rounded-pill shadow-sm"
  onClick={() => navigate("/register")}
>
  👤 USER
</button>

<button
  className="btn btn-outline-warning btn-sm fw-semibold px-4 rounded-pill"
  onClick={() => navigate("/AdminLogin")}
>
  🛡 ADMIN
</button>

      </div>
    </nav>
  );
}
