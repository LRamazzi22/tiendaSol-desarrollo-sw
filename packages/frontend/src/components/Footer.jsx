import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="footer-logo">
          <img src="../../images/tiendaSolLogo.png" alt="tiendaSolLogo" />
        </div>
        <div className="footer-icons">
          <a href="https://www.youtube.com/watch?v=ekFaaEU8Yuw" aria-label="YouTube">
            <i className="fa-solid fa-phone" aria-hidden="true"></i>
          </a>
          <a href="#" aria-label="Email">
            <i className="fa-regular fa-envelope" aria-hidden="true"></i>
          </a>
          <a href="https://www.instagram.com/" aria-label="Instagram">
            <i className="fa-brands fa-instagram" aria-hidden="true"></i>
          </a>
          <a href="https://www.facebook.com/" aria-label="Facebook">
            <i className="fa-brands fa-facebook-f" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <div className="footer-right">
        <div className="footer-links">
          <a href="#">Preguntas frecuentes</a>
          <a href="#">Acuerdo privacidad</a>
          <a href="#">Ver legales</a>
          <a href="#">Contacto</a>
        </div>
        <div id="footer-line"></div>
      </div>
    </footer>
  );
};

export default Footer;