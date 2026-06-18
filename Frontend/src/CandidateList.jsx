import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import UserNavbar from "./UserNavbar";
import { useLocation } from "react-router-dom";
function CandidateList() {

  const { state } = useLocation();

  const { electionId } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [voted, setVoted] = useState(false);

  let app = process.env.REACT_APP_API_URL;
  
  if (!localStorage.getItem("userId")) {
  localStorage.setItem("userId", Date.now());
}
const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios
      .get(`${app}/candidates/election/${electionId}`)
      .then(res => setCandidates(res.data));
  }, [electionId]);

  const vote = (candidateId) => {
  axios.post(`${app}/vote`, null, {
    params: {
      userId: userId,
      candidateId: candidateId
    }
  })
  .then(res => {
    alert(res.data);

    // ✅ disable ONLY if vote is successful
    if (res.data === "Vote Cast Successfully") {
      setVoted(true);
    }
  })
  .catch(() => alert("Voting failed"));
};
// const userId = localStorage.getItem("userId");

// const vote = (candidateId) => {
//   axios.post("http://localhost:8080/vote", null, {
//     params: {
//       userId: userId,
//       candidateId: candidateId
//     }
//   })
//   .then(res => {
//     alert(res.data);
//     if (res.data === "Vote Cast Successfully") {
//       setVoted(true);
//     }
//   })
//   .catch(() => alert("Voting failed"));
// };

  return (
    <>
      <UserNavbar />

      <div style={{ width: "90%", margin: "40px auto" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
         {state?.electionName}
        </h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#2196f3", color: "white" }}>
            <tr>
              <th style={th}>Candidate Profile</th>
              <th style={th}>Candidate Name</th>
              <th style={th}>Party Name</th>
              <th style={th}>Vote</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map(c => (
              <tr key={c.id} style={{ textAlign: "center" }}>
                <td style={td}>
                  <img
                    src={`http://localhost:8080/uploads/${c.imageName}`}
                    alt=""
                    style={{
                      width: "90px",
                      height: "90px",
                      borderRadius: "50%",
                      objectFit: "cover"
                    }}
                  />
                </td>

                <td style={td}>{c.candidateName}</td>
                <td style={td}>{c.partyName}</td>

                <td style={td}>
                  <button
                    onClick={() => vote(c.id)}
                    disabled={voted}
                    style={{
                      background: "none",
                      color: voted ? "gray" : "#2196f3",
                      border: "none",
                      cursor: voted ? "not-allowed" : "pointer",
                      fontWeight: "bold"
                    }}
                  >
                    {voted ? "Voted" : "Vote"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* styles */
const th = {
  padding: "15px",
  border: "1px solid #000"
};

const td = {
  padding: "15px",
  border: "1px solid #000"
};

export default CandidateList;
