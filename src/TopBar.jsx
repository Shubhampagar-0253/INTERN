import React from "react";
import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="top-header">

      <div className="left-side">
        <span className="simple-icon">⟳</span> Language
        <span className="divider">|</span>

        <span className="simple-icon">f</span>
        <span className="simple-icon">◎</span>
        <span className="simple-icon">✉</span>
        <span className="simple-icon">✦</span>

        <span className="divider">|</span>

        <input type="text" placeholder="Search..." className="search-bar" />
      </div>

      <div className="right-side">
        <a>Home</a>
        <a>About</a>
        <a>Surgeries</a>
        <a>Media</a>
        <a>Blog</a>
        <a>Contact</a>

        <button className="login-btn">LOGIN</button>
      </div>

    </div>
  );
};

export default TopBar;
