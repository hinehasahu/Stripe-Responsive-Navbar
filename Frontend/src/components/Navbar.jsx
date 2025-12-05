import React, { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenuOpen, setSubMenuOpen] = useState(false);

  return (
    <>
      <header className="hero-nav">
        <nav className="nav-container">
          <div className="logo">Logo</div>

          {/* Desktop Menu */}
          <ul className="nav-links">
            <li>
              Products <span>▾</span>
            </li>
            <li
              className="has-sub"
              onMouseEnter={() => setSubMenuOpen(true)}
              onMouseLeave={() => setSubMenuOpen(false)}>
              Solutions <span>▾</span>
            </li>
            <li>
              Developers <span>▾</span>
            </li>
            <li>
              Resources <span>▾</span>
            </li>
            <li>Pricing</li>
          </ul>

          {/* RIGHT DESKTOP ACTIONS */}
          <div className="nav-actions">
            <a href="#" className="signin">
              Sign in <span>›</span>
            </a>
            <button className="cta-btn">
              Contact sales <span>›</span>
            </button>
          </div>

          {/* MOBILE HAMBURGER / CLOSE */}
          <button
            className="menu-icon"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <div className="close-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {" "}
          <X />{" "}
        </div>
        <ul className="mobile-list">
          <li>
            Products{" "}
            <span>
              <ChevronRight />{" "}
            </span>
          </li>
          <li
            className="has-sub"
            onMouseEnter={() => setSubMenuOpen(true)}
            onMouseLeave={() => setSubMenuOpen(false)}>
            Solutions{" "}
            <span>
              <ChevronRight />
            </span>
          </li>
          <li>
            Developers{" "}
            <span>
              <ChevronRight />
            </span>
          </li>
          <li>
            Resources{" "}
            <span>
              <ChevronRight />
            </span>
          </li>
          <li>Pricing </li>
          <li>Support </li>
          <li>Sign in </li>
        </ul>

        {/* FIXED BOTTOM BAR */}
        <div className="mobile-bottom">
          <button className="start-btn">
            Start now <span>›</span>
          </button>
          <button className="contact-btn">
            Contact sales <span>›</span>
          </button>
        </div>

        {/* SUBMENU FOR SOLUTIONS */}
        <div className={`submenu ${subMenuOpen ? "open-sub" : ""}`}>
          {/* BACK BUTTON */}
          <div className="submenu-top">
            <span className="back-btn" onClick={() => setSubMenuOpen(false)}>
              ‹ Back
            </span>
            <span
              className="close-x"
              onClick={() => {
                setSubMenuOpen(false);
                setMenuOpen(false);
              }}>
              <X />
            </span>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="submenu-scroll">
            <h4 className="sub-title">BY STAGE</h4>
            <div className="sub-link">🏢 Enterprises</div>
            <div className="sub-link">🚀 Startups</div>

            <hr className="divider" />

            <h4 className="sub-title">BY USE CASE</h4>
            <div className="sub-link">🪙 Crypto</div>
            <div className="sub-link">🛒 E-commerce</div>
            <div className="sub-link">🏦 Embedded finance</div>
            <div className="sub-link">📊 Finance automation</div>
            <div className="sub-link">🌍 Global businesses</div>
            <div className="sub-link">💳 In-app payments</div>
            <div className="sub-link">🏪 Marketplaces</div>
            <div className="sub-link">🧱 Platforms</div>
          </div>
        </div>
      </div>
    </>
  );
}
