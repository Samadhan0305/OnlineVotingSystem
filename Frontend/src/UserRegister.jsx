import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function UserRegister() {

  
  const navigate = useNavigate(); 
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    dob: "",
    email: "",
    gender: "",
    phone: "",
    address: "",
    password: ""
  });

  let app = process.env.REACT_APP_API_URL;

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  // backend ला पाठवायचा data
  let registerData = {
    firstname: user.firstname,
    lastname: user.lastname,
    dob: user.dob,
    email: user.email,
    gender: user.gender,
    phone: user.phone,
    address: user.address,
    password: user.password
  };

  axios
    .post(`${app}/register`, registerData)
    .then((res) => {
      alert(res.data); // SUCCESS / EMAIL_ALREADY_EXISTS
      navigate("/UserLogin");
    })
    .catch((error) => {
      if (error.response && error.response.data) {
        alert(error.response.data);
      } else {
        alert("Registration failed ❌");
      }
    });
};

  return (
    <div>
    
    <div className="register-container">
      <h3 className="text-center mb-4">USER REGISTER</h3>

      <form className="register-form" onSubmit={handleSubmit}>
        <input type="text" name="firstname" placeholder="First Name"
          onChange={handleChange} required />

        <input type="text" name="lastname" placeholder="Last Name"
          onChange={handleChange} required />

        <input type="date" name="dob"
          onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email"
          onChange={handleChange} required />

        <select name="gender" onChange={handleChange} required>
          <option value="">Select Your Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input type="text" name="phone" placeholder="Phone No"
          onChange={handleChange} required />

        <textarea name="address" placeholder="Address"
          onChange={handleChange} required></textarea>

        <input type="password" name="password" placeholder="Password"
          onChange={handleChange} required />

        <button className="btn btn-primary w-100 mt-3">
          SIGN UP
        </button>
        <p className="text-center">
  Already registered?
  <button
    type="button"
    className="btn btn-link"
    onClick={() => navigate("/UserLogin")}
  >
    Login
  </button>
</p>
      </form>
    </div>
    </div>
   
  );
}
