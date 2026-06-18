import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from './Home';
import Navbar from './Navbar';
import UserRegister from './UserRegister';
import UserLogin from './UserLogin';
import AdminLogin from './AdminLogin';
import AdminHome from './AdminHome';
import VoterDetails from './VoterDetails';
import AddElection from './AddElection';
import UserNavbar from './UserNavbar';
import UserHome from './UserHome';
import Elections from './Elections';
import AddCandidate from './AddCandidate';
import CandidateList from './CandidateList';
import CandidateElection from './CandidateElection';
import ElectionResult from './ElectionResult';
function Layout() {
  const location = useLocation();

  // 👉 Navbar only on these pages
  const showNavbar =
    location.pathname === "/" ||
    location.pathname === "/register" ||
    location.pathname === "/UserLogin" ||
    location.pathname === "/AdminLogin";

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<UserRegister />} />
        <Route path="/UserLogin" element={<UserLogin />} />
        <Route path="/AdminLogin" element={<AdminLogin />} />
        <Route path="/AdminHome" element={<AdminHome />} />
        <Route path="/VoterDetails" element={<VoterDetails></VoterDetails>}></Route>
        <Route path="/AddElection" element={<AddElection></AddElection>}></Route>
        <Route path="/UserNavbar" element={<UserNavbar></UserNavbar>}></Route>
        <Route path="/UserHome" element={<UserHome></UserHome>}></Route>
        <Route path="/Elections" element={<Elections></Elections>}></Route>
        <Route path="/AddCandidate" element={<AddCandidate></AddCandidate>}></Route>
        <Route path="/candidates/:electionId" element={<CandidateList />} />
        <Route path="/CandidateElection" element={<CandidateElection></CandidateElection>}></Route>
        <Route path="/results/:electionId" element={<ElectionResult></ElectionResult>}></Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
