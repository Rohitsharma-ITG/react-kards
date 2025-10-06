import React from "react";
import { useState } from "react";
import Navbar from "./Navbar";

function Section_1() {

    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => {
      setIsOpen(!isOpen);
    };

  return (
    <>
     <div className="nav">
     
        </div>
      <section className="section_1">
       <div className="main_container section_1_wrap">
       <div className="section_1_inner">
       
	   			<h5>Hello, World.</h5>
	   			<h1>I'm Juan Dela Cruz.</h1>
	   			<p className="intro_content">
	   				<span className="firstspan">Front-end Developer</span>
	   				<span className="secondspan">UI/UX Designer</span> 
	   			</p>
	   		<div className="section_1_btn_wrap">
         <a className="section_1_button" href="#about" title="">More About Me <i class="fa-solid fa-angle-down"></i></a>
        </div>
       
	   		</div>
         <div className="social_icons">
          <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#"><i class="fa-brands fa-behance"></i></a>
          <a href="#"><i class="fa-brands fa-twitter"></i></a>
          <a href="#"><i class="fa-brands fa-dribbble"></i></a>
          <a href="#"><i class="fa-brands fa-instagram"></i></a>
        </div>
       </div>
      
      </section>
    </>
  );
}

export default Section_1;
