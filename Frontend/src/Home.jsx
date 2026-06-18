import React from "react";
//import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <img
        src="images.jpg"
        alt="Voting"
        className="home-image"
      />

      <div className="overlay-text">
        <h1>
          ONLINE ELECTION <span>SYSTEM</span>
        </h1>
        
  <p>
    One Nation, One Election: Saving Time, Cost, and Resources
  </p>

        <p>...................................</p>
      </div>
    </div>
  );
}
