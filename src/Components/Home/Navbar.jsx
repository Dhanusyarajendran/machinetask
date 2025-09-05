import React from "react";
import { NavLink } from 'react-router-dom';

import homeicon from '../../assets/homeicon.png';
import qricon from '../../assets/qricon.png';
import historyicon from '../../assets/historyicon.png';
import profileicon from '../../assets/profileicon.png';
import vectoricon from '../../assets/vectoricon.png';
import Bharatlogo from '../../assets/Bharatlogo.png'

import '../Home/Navbar.css';

const Sidebar = () => {
  return (
    <div className="">
      <div className="sidebar">

        <NavLink to="/" end className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
          <img src={homeicon} alt="home" className="icon" />
          Home
        </NavLink>

        <NavLink to="/qrpage" 
          className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}>
          <img src={qricon} alt="qr" />
          QR
        </NavLink>

        <NavLink  to="/history" 
          className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
        >
          <img src={historyicon} alt="history" />
          History
          <img src={vectoricon} width={20} height={20} className="vector_icon" alt="vector_icon" />
        </NavLink>

        <NavLink  to="/profile" className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
        >
          <img src={profileicon} alt="profile" />
          Profile
        </NavLink>

      </div>

      <div className="bharat-container">
        <div className="logo-text">
          <img src={Bharatlogo} alt="vector_righticon" className="vector-icon"></img>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
