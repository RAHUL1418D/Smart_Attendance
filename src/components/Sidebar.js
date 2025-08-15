import React from 'react';
import { Link } from 'react-router-dom';
import './cssStyles/SideBar.css'

function Sidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/AttendanceViewer">View Attendance</Link></li>
        <li><Link to="/Timetable">Time Table</Link></li>
        <li><Link to="/PhotoGallery">View Photos</Link></li>
      </ul>

    </div>
  );
}

export default Sidebar;
