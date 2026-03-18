import React, { useState, useEffect } from "react";
import logo from "../assets/logo-svg.svg";
import menuIcon from "../assets/menu.png";
import accountIcon from "../assets/account.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Drawer styles
  const drawerStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    width: "80vw",
    maxWidth: "320px",
    background: "#fff",
    boxShadow: "rgba(0,0,0,0.2) 2px 0 8px",
    zIndex: 1200,
    transition: "transform 0.35s cubic-bezier(.4,0,.2,1)",
    transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.2)",
    display: isMobile && menuOpen ? "block" : "none",
    zIndex: 999,
  };

  const drawerHeaderStyle = {
    background: "#1f5f7a", 
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 24px",
    fontSize: "20px",
    fontWeight: "bold",
  };

  const linkStyle = (name) => ({
    textDecoration: "none",
    fontSize: "14px",
    color: activeLink === name ? "#1f5f7a" : "black",
    fontWeight: 500,
    background: activeLink === name ? "#E9EEF2" : "transparent",
    borderRadius: "50px",
    padding: "10px 20px",
    transition: "background 0.2s, color 0.2s",
    display: "inline-block",
  });

  const navbarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    background: "#fff",
    position: "relative",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    zIndex: 1100,
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
  };

  const logoContainer = {
    flex: 1, // Takes 1/3 space on the left
    display: "flex",
    justifyContent: "flex-start"
  };

  const linksStyle = {
    display: isMobile ? "none" : "flex",
    flex: 1, // Takes 1/3 space in the middle
    justifyContent: "center", // Centers the links perfectly
    gap: "20px",
    alignItems: "center",
  };

  const rightStyle = {
    flex: 1, // Takes 1/3 space on the right
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "15px",
  };

  const logoImgStyle = {
    height: "50px",
    width: "auto",
  };

  return (
    <>
      <div style={overlayStyle} onClick={() => setMenuOpen(false)} />

      <div style={navbarStyle}>
        {/* Left: Logo */}
        <div style={logoContainer}>
          <img src={logo} alt="logo" style={logoImgStyle} />
        </div>

        {/* Middle: Centered Links */}
        <div style={linksStyle}>
          <a href="#" style={linkStyle("Home")} onClick={() => setActiveLink("Home")}>
            Home
          </a>
          <a href="#" style={linkStyle("Contact Us")} onClick={() => setActiveLink("Contact Us")}>
            Contact Us
          </a>
        </div>

        {/* Right: Icons */}
        <div style={rightStyle}>
          <img src={accountIcon} alt="account" style={{ width: 28, height: 28, cursor: "pointer" }} />
          <button
            style={{ background: "none", border: "none", cursor: "pointer", display: isMobile ? "block" : "none" }}
            onClick={() => setMenuOpen(true)}
          >
            <img src={menuIcon} alt="menu" style={{ width: 28, height: 28 }} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div style={drawerStyle}>
        <div style={drawerHeaderStyle}>
          <span>Menu</span>
          <button 
            onClick={() => setMenuOpen(false)} 
            style={{ background: "none", border: "none", color: "#fff", fontSize: "24px", cursor: "pointer" }}
          >
            ×
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "20px", gap: "10px" }}>
          <a href="#" style={linkStyle("Home")} onClick={() => { setActiveLink("Home"); setMenuOpen(false); }}>
            Home
          </a>
          <hr style={{ border: "none", height: "1px", background: "#eee" }} />
          <a href="#" style={linkStyle("Contact Us")} onClick={() => { setActiveLink("Contact Us"); setMenuOpen(false); }}>
            Contact Us
          </a>
        </div>
      </div>
    </>
  );
}

export default Navbar;