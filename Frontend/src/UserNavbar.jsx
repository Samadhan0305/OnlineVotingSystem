import React from "react";
import { useNavigate } from "react-router-dom";

function UserNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/UserLogin");
  };

  return (
    <div>
    <div className="user-navbar">
      <div className="logo">ONLINE ELECTION</div>

      <div className="menu">
        <button onClick={() => navigate("/UserHome")}>HOME</button>
        <button onClick={() => navigate("/Elections")}>ELECTIONS</button>
        <button className="logout" onClick={logout}>LOGOUT</button>
      </div>
    </div>
    </div>
  );
}

export default UserNavbar;
