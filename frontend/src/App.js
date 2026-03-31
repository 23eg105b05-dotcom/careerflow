import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import StudentRegister from './pages/StudentRegister';
import EligibleCompanies from './pages/EligibleCompanies';
import TrackApplications from './pages/TrackApplications';
import AddCompany from './pages/AddCompany';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
        <Link className="navbar-brand" to="/">🎓 CareerFlow</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/register">Register</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/eligible">Eligible Companies</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/track">Track Applications</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin/company">Add Company</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin/dashboard">Admin Dashboard</NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {/* Page Content */}
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<StudentRegister />} />
          <Route path="/register" element={<StudentRegister />} />
          <Route path="/eligible" element={<EligibleCompanies />} />
          <Route path="/track" element={<TrackApplications />} />
          <Route path="/admin/company" element={<AddCompany />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
