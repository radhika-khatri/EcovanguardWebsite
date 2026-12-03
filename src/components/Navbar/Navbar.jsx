import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

import "./Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/solutions", label: "Solutions" },
  { to: "/smart-chute", label: "Smart Chute" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/gallery", label: "Gallery" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="navbar">

      <Link to="/" className="logo" onClick={() => setOpen(false)}>
        <span className="logoIcon">✦</span>
        <h2>EcoVanguard</h2>
      </Link>

      <button
        type="button"
        className="navToggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="navLinks"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <ul id="navLinks" className={open ? "isOpen" : ""}>

        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} end={link.to === "/"} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          </li>
        ))}

      </ul>

    </nav>
  );
}

export default Navbar;
