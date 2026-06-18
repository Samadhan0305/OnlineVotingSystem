import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

function AddCandidate() {
  let app = process.env.REACT_APP_API_URL;
  // store elections
  const [elections, setElections] = useState([]);

  // form values
  const [electionId, setElectionId] = useState("");
  const [candidateName,setcandidateName]=useState("");
  const [partyName, setPartyName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState(null);

  // load elections when page opens
  useEffect(() => {
    axios.get(`${app}/elections`)
      .then(res => setElections(res.data));
  }, []);

  // submit button
  const submitCandidate = () => {
    const data = new FormData();
    data.append("electionId", electionId);
    data.append("candidateName",candidateName);
    data.append("partyName", partyName);
    data.append("address", address);
    data.append("phone", phone);
    data.append("image", image);

    axios.post(`${app}/candidates`, data)
      .then(() => alert("Candidate Added"))
      .catch(() => alert("Error"));
  };

  return (
    <>
    <AdminNavbar></AdminNavbar>
    <div style={{ width: "400px", margin: "100px auto" }}>
      <h3 style={{ textAlign: "center" }}>ADD CANDIDATE</h3>

      {/* Election dropdown */}
      <select
        className="form-select mb-3"
        onChange={(e) => setElectionId(e.target.value)}
      >
        <option value="">Select Election</option>
        {elections.map(e => (
          <option key={e.id} value={e.id}>
            {e.electionName}
          </option>
        ))}
      </select>

      <input
        className="form-control mb-3"
        placeholder="Candidate Name"
        onChange={(e) => setcandidateName(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Party Name"
        onChange={(e) => setPartyName(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Address"
        onChange={(e) => setAddress(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Phone No"
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="file"
        className="form-control mb-3"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button className="btn btn-primary w-100" onClick={submitCandidate}>
        SUBMIT
      </button>
    </div>
    </>
  );
}

export default AddCandidate;
