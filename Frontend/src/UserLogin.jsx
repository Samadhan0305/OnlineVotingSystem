import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserNavbar from "./UserNavbar";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  let app = process.env.REACT_APP_API_URL;

  // login handler
  const userlogin = (e) => {
    e.preventDefault();

    let logindata = {
      email: email,
      password: password
    };

    axios
      .post(`${app}/login`, logindata)
      .then((res) => {
        let user = res.data;

        // save user info
        localStorage.setItem("userinfo", JSON.stringify(user));

        alert("Login Successful ✅");

        // redirect after login
        navigate("/UserHome");
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          alert(error.response.data);
        } else {
          alert("Invalid Email or Password ❌");
        }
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
    
    <div className="card shadow border-0" style={{ width: "340px", borderRadius: "12px" }}>
      <div className="card-body p-4">

        <h5 className="text-center mb-4 text-success fw-bold">
          USER LOGIN
        </h5>

        <form onSubmit={userlogin}>
          
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="text-center">
            <button className="btn btn-success btn-sm px-4" type="submit">
              LOGIN
            </button>
          </div>

        </form>

      </div>
    </div>

  </div>
</div>

  );
}
