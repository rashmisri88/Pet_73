import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} PetAdopt | Made with ❤️ for Pets</p>
    </footer>
  );
}

export default Footer;
