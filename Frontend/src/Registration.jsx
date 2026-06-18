import React, { useState } from "react";
import axios from "axios";

export default function Registration() {
  
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    dob: "",
    email: "",
    gender: "",
    phone: "",
    address: "",
    password: "",
    confirmpassword: ""
  });

  let app = process.env.REACT_APP_API_URL;


  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user.password !== user.confirmpassword) {
      alert("Passwords do not match ❌");
      return;
    }

    axios
      .post(`${app}/register`, {
        firstname: user.firstname,
        lastname: user.lastname,
        dob: user.dob,
        email: user.email,
        gender: user.gender,
        phone: user.phone,
        address: user.address,
        password: user.password
      })
      .then((res) => {
        alert(res.data); // SUCCESS or EMAIL_EXISTS
      })
      .catch(() => {
        alert("Registration failed ❌");
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="firstname" placeholder="First Name" onChange={handleChange} />
      <input name="lastname" placeholder="Last Name" onChange={handleChange} />
      <input name="dob" placeholder="DOB" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="gender" placeholder="Gender" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="address" placeholder="Address" onChange={handleChange} />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <input type="password" name="confirmpassword" placeholder="Confirm Password" onChange={handleChange} />
      <button type="submit">Register</button>
      
    </form>
  );
}
