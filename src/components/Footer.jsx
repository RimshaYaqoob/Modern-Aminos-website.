import React, { useState } from "react";
import logo from "../assets/logo-svg.svg";
import { useEffect } from "react";

const Footer = () => {


  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Resize listener add kiya taake real-time update ho
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const styles = {
    footer: {
      backgroundColor: "#113B54",
      color: "#ffffff",
      padding: "60px 0 20px 0",
      fontFamily: "Arial, sans-serif",
    },
    wideContainer: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: "0 30px",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
    },
    column: {
      flex: "1",
      minWidth: "250px",
      marginBottom: "30px",
    },
    bottomBar: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: "10px 30px",
      display: "flex",
      justifyContent: "space-between",
      // Mobile par column direction aur center align kiya gaya hai
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "center" : "flex-start",
      gap: isMobile ? "15px" : "0px",
      fontSize: "13px",
      color: "#ffffff", 
      borderTop: "1px solid rgba(255,255,255,0.1)", // Halka sa divider desktop ke liye
      paddingTop: "20px",
    },
    bottomLinks: {
      display: "flex",
      // Links ko bhi mobile par column ya wrap karne ke liye logic
      flexWrap: "wrap",
      justifyContent: isMobile ? "center" : "flex-end",
      gap: isMobile ? "15px" : "25px",
    },
    rightColumn: {
      flex: "1",
      minWidth: "250px",
      marginBottom: "30px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      textAlign: "right",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "15px",
      filter: "brightness(0) invert(1)",
    },
    heading: {
      fontSize: "19px",
      marginBottom: "15px",
      fontWeight: "600",
      color: "#ffffff",
    },
    link: {
      display: "block",
      marginBottom: "8px",
      cursor: "pointer",
      color: "#ffffff",
      textDecoration: "none",
      fontSize: "14px",
    },
    emailBox: {
      display: "flex",
      marginTop: "15px",
      borderRadius: "30px",
      overflow: "hidden",
      backgroundColor: "#244f63",
      width: "100%",
      maxWidth: "320px",
      border: "1px solid #ffffff",
    },
    input: {
      flex: 1,
      padding: "12px 15px",
      border: "none",
      outline: "none",
      background: "transparent",
      color: "#ffffff",
      fontSize: "14px",
    },
    button: {
      padding: "12px 25px",
      backgroundColor: "#ffffff",
      color: "#113B54",
      border: "none",
      cursor: "pointer",
      fontWeight: "bold",
    },
    disclaimerContainer: {
      maxWidth: "1100px",
      margin: "40px auto",
      padding: "0 20px",
      textAlign: "left",
    },
    disclaimerText: {
      fontSize: "15px",
      lineHeight: "1.7",
      color: "#ffffff", 
      opacity: 1, 
      textAlign: "center",
    },

    cart: {
      position: "fixed",
      right: "30px",
      bottom: "30px",
      backgroundColor: "#2c6d8a",
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
      zIndex: 1000,
    },
    badge: {
      position: "absolute",
      top: "0px",
      left: "0px",
      backgroundColor: "#000000",
      width: "18px",
      height: "18px",
      borderRadius: "50%",
      fontSize: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.wideContainer}>
        {/* Left Column */}
        <div style={styles.column}>
          <div style={styles.logo}>
            <img src={logo} alt="Logo" style={{ width: "170px" }} />
          </div>
          <p style={{ fontSize: "14px", color: "#ffffff" }}>
            Quality products and exceptional service <br /> are very important to us
          </p>
        </div>

        {/* Middle Column */}
        <div style={styles.column}>
          <div style={styles.heading}>Contact Us</div>
          <p style={{ fontSize: "14px", color: "#ffffff" }}>✉ cs@modernaminos.com</p>

          <div style={{ marginTop: "20px" }}>
            <div style={styles.heading}>Quick Links</div>
            <a style={styles.link}>Home</a>
            <a style={styles.link}>Contact us</a>
          </div>
        </div>

        {/* Right Column (Subscribe) */}
        <div>
          <div style={styles.heading}>Subscribe now to save 15%</div>
          <p style={{ fontSize: "14px", color: "#ffffff" }}>
            Subscribe and Get Exclusive Updates <br />
            Straight to your Inbox for Free
          </p>
          <div style={styles.emailBox}>
            <input type="email" placeholder="Email" style={styles.input} />
            <button style={styles.button}>Send</button>
          </div>
        </div>
      </div>

      {/* Disclaimer Section */}
      <div style={styles.disclaimerContainer}>
        <p style={styles.disclaimerText}>
          Please be advised: All compounds and research materials provided by Modern Aminos are strictly for laboratory and research use only. They are not approved for human consumption by the Food and Drug Administration (FDA). These products should not be used for any form of in vivo experimentation or for any other non-laboratory purpose. By purchasing these products, you acknowledge that they will be used exclusively within a controlled and qualified research environment.
        </p>
      </div>

      {/* Bottom Bar Section */}
      <div style={styles.bottomBar}>
        <div style={{ color: "#ffffff" }}>Copyright 2026, All Rights Reserved.</div>
        <div style={styles.bottomLinks}>
          <span style={{ cursor: "pointer", color: "#ffffff" }}>Privacy Policy</span>
          <span style={{ cursor: "pointer", color: "#ffffff" }}>Refund Policy</span>
          <span style={{ cursor: "pointer", color: "#ffffff" }}>Terms & Conditions</span>
          <span style={{ cursor: "pointer", color: "#ffffff" }}>Terms of Service</span>
        </div>
      </div>

      {/* Floating Cart Icon */}
      <div style={styles.cart}>
        🛒
        <div style={styles.badge}>0</div>
      </div>
    </footer>
  );
};

export default Footer;