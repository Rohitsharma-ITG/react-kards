import React, { useState } from "react";

function Navbar() {
  const [click, SetClick] = useState(false);
  function ChangeBar() {
    SetClick(!click);

  }

  return (
    <>
      <div className="navbar_main">
        <div className="nav_name">
          <div className={click ? "change" : "Nochange "} onClick={ChangeBar}>
            <div className="bar1"></div>
            <div className="bar2"></div>
            <div className="bar3"></div>
          </div>
          <div className="logo">
            <a className="logo_img" href="#">
         
              KARDS
            </a>
          </div>
        </div>

        <div className={ click ? "navWarp" : "wrap"}>
          <ul className="list_main">
            <li className="list">
              <a className="current" href="#">
                Home
              </a>
            </li>
            <li className="list">
              <a href="#about">About</a>
            </li>
            <li className="list">
              <a href="#resume">Resume</a>
            </li>
            <li className="list">
              <a href="#portfolio">Portfolio</a>
            </li>
            <li className="list">
              <a href="#Services">Services</a>
            </li>
            <li className="list">
              <a href="#contact">Contact</a>
            </li>
            <li className="list">
              <a href="#">Style Demo</a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
