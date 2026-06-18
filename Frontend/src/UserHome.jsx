import React from "react";
import UserNavbar from "./UserNavbar";


function UserHome() {
  return (
    <>
          <UserNavbar />
           
          <div style={{ position: "relative" }}>
            <img
              src="/voting.jpg"
              alt="Online Election"
              style={{
                width: "100%",
                height: "90vh",
                objectFit: "cover"
              }}
            />
    
            <h1
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "#000",
                fontWeight: "bold",
                background: "rgba(255,255,255,0.7)",
                padding: "15px 30px",
                borderRadius: "10px"
              }}
            >
              ONLINE ELECTION SYSTEM
            </h1>
          </div>
        </>
  );
}

export default UserHome;
