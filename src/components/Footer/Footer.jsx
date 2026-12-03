import { Link } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footerGrid">

        <div className="footerBrand">
          <Link to="/" className="footerLogo">
            <span>✦</span>
            <h2>EcoVanguard</h2>
          </Link>
          <p className="footerTagline">Turning Sustainability Into Habit</p>
          <p className="footerAbout">
            Smart waste management for commercial buildings and farms, from
            segregation and biodigestion to connected garbage chutes.
          </p>
        </div>

        <div className="footerCol">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/smart-chute">Smart Chute System</Link></li>
            <li><Link to="/dashboard">Dashboard Demo</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>

        <div className="footerCol">
          <h3>Contact</h3>
          <ul>
            <li>
              <a className="footerItem" href="mailto:radhikakhatri9876@gmail.com">
                <FaEnvelope />
                <span>radhikakhatri9876@gmail.com</span>
              </a>
            </li>
            <li>
              <a className="footerItem" href="mailto:adittewari48@gmail.com">
                <FaEnvelope />
                <span>adittewari48@gmail.com</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="footerBottom">
        © 2026 EcoVanguard. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
