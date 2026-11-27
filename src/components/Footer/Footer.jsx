import "./Footer.css";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footerTop">

        <h2>EcoVanguard</h2>

        <p>
          Turning Sustainability Into Habit
        </p>

      </div>

      <div className="footerMiddle">

        <div className="footerItem">

          <FaEnvelope />

          <span>radhikakhatri9876@gmail.com</span>

        </div>

        

        <div className="footerItem">

          <FaEnvelope />

          <span>adittewari48@gmail.com</span>

        </div>

      </div>

      <div className="footerBottom">

        © 2026 EcoVanguard. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;