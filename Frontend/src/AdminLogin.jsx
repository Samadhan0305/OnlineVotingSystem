import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

let app = process.env.REACT_APP_API_URL;

  const adminLogin = (e) => {
    e.preventDefault();

    let logindata = {
      email: email,
      password: password
    };

    axios
      .post(`${app}/Login`, logindata)
      .then((res) => {
        let user = res.data;

        localStorage.setItem("admin", JSON.stringify(user));
        alert("Admin Login Successful ✅");
        navigate("/AdminHome");
      })
      .catch(() => {
        alert("Invalid Email or Password ❌");
      });
  };

  return (
    <div
      style={{
        backgroundImage: "url('/voting.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "90vh"
      }}
    >
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
        <div className="card shadow-lg p-4" style={{ width: "350px", borderRadius: "12px" }}>
          
          <h4 className="text-center mb-4 text-primary fw-bold">
            ADMIN LOGIN
          </h4>

          <form onSubmit={adminLogin}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="text-center">
              <button className="btn btn-primary btn-sm px-4" type="submit">
                LOGIN
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
