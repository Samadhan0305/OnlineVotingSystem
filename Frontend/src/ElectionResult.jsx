import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useLocation } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";

function ElectionResult() {
  const { state } = useLocation();
  const { electionId } = useParams();


  const [results, setResults] = useState([]);
  const [winner, setWinner] = useState(null);

  let app = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios.get(`${app}/results/${electionId}`)
      .then(res => setResults(res.data));

    axios.get(`${app}/winner/${electionId}`)
      .then(res => setWinner(res.data));
  }, [electionId]);

  return (
    <>
      <AdminNavbar />

      <div style={{ width: "90%", margin: "30px auto" }}>

        {/* Title */}
        <div
          style={{
            background: "linear-gradient(90deg, #0d6efd, #6610f2)",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            textAlign: "center",
            marginBottom: "25px"
          }}
        >
          <h2 style={{ margin: 0 }}>
            {state?.electionName} – Election Results
          </h2>
        </div>

        {/* Winner Card */}
        {winner && (
          <div
            style={{
              background: "#e8f5e9",
              borderLeft: "6px solid green",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "25px",
              textAlign: "center",
              fontSize: "18px",
              fontWeight: "600"
            }}
          >
            🏆 Winner: {winner.candidateName} ({winner.partyName})
          </div>
        )}

        {/* Results Table */}
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              tableLayout: "fixed", // important for column alignment
              background: "white",
              boxShadow: "0 0 10px rgba(0,0,0,0.15)",
              borderRadius: "10px",
              overflow: "hidden"
            }}
          >
            <thead style={{ background: "#0d6efd", color: "white" }}>
              <tr>
                <th style={{ ...thStyle, width: "20%", textAlign: "center" }}>Profile</th>
                <th style={{ ...thStyle, width: "35%", textAlign: "center" }}>Candidate</th>
                <th style={{ ...thStyle, width: "25%", textAlign: "center" }}>Party</th>
                <th style={{ ...thStyle, width: "20%", textAlign: "center" }}>Votes</th>
              </tr>
            </thead>

            <tbody>
              {results.map(r => (
                <tr key={r.candidateId}>
                  {/* Profile */}
                  <td style={{ ...tdStyle, textAlign: "center" }}>
                    <img
                      src={`http://localhost:8080/uploads/${r.imageName}`}
                      alt="candidate"
                      width="60"
                      height="60"
                      style={{
                        borderRadius: "50%",
                        border: "2px solid #0d6efd"
                      }}
                    />
                  </td>

                  {/* Candidate */}
                  <td style={{ ...tdStyle, textAlign: "center"  }}>
                    {r.candidateName}
                  </td>

                  {/* Party */}
                  <td style={{ ...tdStyle, textAlign: "center" }}>
                    {r.partyName}
                  </td>

                  {/* Votes */}
                  <td style={{ ...tdStyle, textAlign: "center", fontWeight: "bold" }}>
                    {r.voteCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </>
  );
}

const thStyle = {
  padding: "12px",
  fontSize: "16px"
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd"
};

export default ElectionResult;
