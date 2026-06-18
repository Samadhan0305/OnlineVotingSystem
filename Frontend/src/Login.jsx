import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  let app = process.env.REACT_APP_API_URL;

  const handleLogin = (e) => {
    e.preventDefault();

    axios.post(`${app}/${app,username,password}/login`, { username, password })
      .then((res) => {
        const user = res.data;

        if (user) {
          localStorage.setItem("userinfo", JSON.stringify(user));

          if (user.role === "admin") {
            navigate("/Admindashboard");
          } else {
            navigate("/EmployeeDashboard");
          }
        } else {
          alert("Invalid Username or Password ❌");
        }
      })
      .catch(() => {
        alert("Login Failed ❌");
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Login</h2>

      <form onSubmit={handleLogin}>
        <input
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-success w-100">Login</button>
      </form>
    </div>
  );
}
