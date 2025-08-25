import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ collapsed }) => {
  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">Admin Panel</div>
      <nav className="menu-items">
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/appointment" className="nav-link">Appointments</Link>
        <Link to="/patients" className="nav-link">Patients</Link>
        <Link to="/settings" className="nav-link">Settings</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
