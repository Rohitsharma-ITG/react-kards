import React from "react";

function Disciption() {
  return (
    <p>
      Lorem ipsum Qui veniam ut consequat ex ullamco nulla in non ut esse in
      magna sint minim officia consectetur nisi commodo ea magna pariatur nisi
      cillum.
    </p>
  );
}
function About() {
  return (
    <>
      <div className="main_container">
        <div className="container">
          <div className="main-about" id="about">
            <h5>About</h5>
            <h2>Let me introduce myself.</h2>

            <div className="about-container">
              <div className="about-profile">
                <div className="ing-about">
                  <img src="./src/assets/about-img.png" alt="about-img" />
                </div>
                <div className="about-description">
                  <p>
                    Lorem ipsum Exercitation culpa qui dolor consequat
                    exercitation fugiat laborum ex ea eiusmod ad do aliqua
                    occaecat nisi ad irure sunt id pariatur Duis laboris amet
                    exercitation veniam labore consectetur ea id quis eiusmod.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-container">
            <div className="about_bottom">
              <div className="about-bot-left">
                <div className="bot-descrption">
                  <h3>Profile</h3>
                  <Disciption />
                </div>
                <div className="bot_bottom">
                  <ul>
                    <li>
                      <h4>Fullname:</h4>
                      <p>Juan Dela Cruz</p>
                    </li>
                    <li>
                      <h4>Birth Date:</h4>
                      <p>September 28, 1987</p>
                    </li>
                    <li>
                      <h4>Job:</h4>
                      <p>Freelancer, Frontend Developer</p>
                    </li>
                    <li>
                      <h4>Website:</h4>
                      <p>www.kardswebsite.com</p>
                    </li>
                    <li>
                      <h4>Email:</h4>
                      <p>me@kardswebsite.com</p>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="about-bot-right">
                <div className="bot-descrption">
                  <h3>Skill</h3>
                  <Disciption />
                </div>
                <div className="right_bottom">
                  <ul class="skill-bars">
                    <li>
                      <div class="progress percent90">
                        <span>90%</span>
                      </div>
                      <strong>HTML5</strong>
                    </li>
                    <li>
                      <div class="progress percent85">
                        <span>85%</span>
                      </div>
                      <strong>CSS3</strong>
                    </li>
                    <li>
                      <div class="progress percent70">
                        <span>70%</span>
                      </div>
                      <strong>JQuery</strong>
                    </li>
                    <li>
                      <div class="progress percent95">
                        <span>95%</span>
                      </div>
                      <strong>PHP</strong>
                    </li>
                    <li>
                      <div class="progress percent75">
                        <span>75%</span>
                      </div>
                      <strong>Wordpress</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="about-btns">
               <div className="hired_btn">
                <a href="#">Hire Me</a>
               </div>
               <div className="download_btn">
                <a href="#">Download CV</a>
               </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
