import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        
        <div className="footer-social d-flex justify-content-center gap-3 mb-3">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaYoutube /></a>
        </div>

        
        <ul className="footer-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">News</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Our Team</a></li>
        </ul>

        
        <p className="footer-copy text-center w-100 m-0">
          Copyright © 2026 | Designed by JYOTHSNA
        </p>

      </div>
    </footer>
  );
}

export default Footer;
