import React from "react";

function Footer() {
  return (
    <>
      <footer>
        <div className="container">
          <div className="">
            <div className="resume-richtext" id="contact">
              <h5>Contact</h5>
              <h2>I'd Love To Hear From You.</h2>
              <p>
                Lorem ipsum Do commodo in proident enim in dolor cupidatat
                adipisicing dolore officia nisi aliqua incididunt Ut veniam
                lorem ipsum Consectetur ut in in eu do.
              </p>
            </div>

            <form className="footer_form">
                <div class="form-field">
                  <input
                    name="contactName"
                    type="text"
                    id="contactName"
                    placeholder="Name"
                    value=""
                    minlength="2"
                    required=""
                    aria-required="true"
                  />
                </div>
                <div class="form-field">
                  <input
                    name="contactEmail"
                    type="email"
                    id="contactEmail"
                    placeholder="Email"
                    value=""
                    required=""
                    aria-required="true"
                  />
                </div>
                <div class="form-field">
                  <input
                    name="contactSubject"
                    type="text"
                    id="contactSubject"
                    placeholder="Subject"
                    value=""
                  />
                </div>
                <div class="form-field">
                  <textarea
                    name="contactMessage"
                    id="contactMessage"
                    placeholder="message"
                    rows="10"
                    cols="50"
                    required=""
                    aria-required="true"
                  ></textarea>
                </div>
                <div>
                  <button class="submitbtn">Submit</button>
                </div>
            </form>
          </div>
          <div className="footer_main">
            <div class="center">
              <div className="footer_icons">
                <i class="fa-solid fa-location-dot"></i>
              </div>

              <h5>Where to find me</h5>

              <span className="line_height_gap">
                <span>1600 Amphitheatre Parkway</span>
                <span>Mountain View, CA</span>
                <span>94043 US</span>
              </span>
            </div>
            <div class="center">
              <div className="footer_icons">
                <i class="fa-solid fa-envelope"></i>
              </div>

              <h5>Email Me At</h5>

              <span>
                <a href="mailto:someone@kardswebsite.com">
                 someone@kardswebsite.com
                </a>
                <a href="mailto:info@kardswebsite.com">info@kardswebsite.com</a>
              </span>
            </div>
            <div class="center">
              <div className="footer_icons">
                <i class="fa-solid fa-phone"></i>
              </div>

              <h5>Call Me At</h5>

              <span>
                <a href="Tel:(+63) 555 1212">Phone: (+63) 555 1212</a>
                <a href="Tel:(+63) 555 0100">Mobile: (+63) 555 0100</a>
                <a href="Tel:(+63) 555 0101">Fax: (+63) 555 0101</a>
              </span>
            </div>
          </div>
        </div>
        <div className="footer_bottom">
          <div className="footer_bottom_icons">
            <div className="social_icons">
              <a href="#">
                <i class="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#">
                <i class="fa-brands fa-behance"></i>
              </a>
              <a href="#">
                <i class="fa-brands fa-twitter"></i>
              </a>
              <a href="#">
                <i class="fa-brands fa-dribbble"></i>
              </a>
              <a href="#">
                <i class="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
          <div className="bottom_down">
            <div class="footer_links">
              <span>© Copyright 2018 </span>
              <span className="footer-border">|</span>
              <span>
                Design by <a href="#">styleshout</a>
              </span>
              <span className="footer-border">|</span>
              <span>
                Distributed by <a href="#">themewagon</a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
