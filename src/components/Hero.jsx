import React from "react";
import Background from "../assets/Background.webp";
import { useState } from "react";
function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const styles = {
    wrapper: {
      width: "100%",
      overflowX: "hidden",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    announcementBar: {
      width: "100%",
      background: "#125e7a",
      color: "#fff",
      textAlign: "center",
      fontSize: "18px",
      padding: "12px 20px",
      fontWeight: "600",

      boxSizing: "border-box",
    },

    linkText: {
      fontSize: "14px",
      color: isHovered ? "red" : "#fff", // Agar hover ho to red, warna white
      textDecoration: isHovered ? "none" : "none",
      cursor: "pointer",
      transition: "color 0.3s ease", // Smooth transition ke liye
    },

    heroSection: {
      width: "100%",
      minHeight: "900px",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundImage: `url(${Background})`,
      color: "#fff",
      boxSizing: "border-box",
      borderRadius: "20px",
      marginTop: "30px",
    },
    contentSide: {
      flex: "1 1 500px",
      position: "relative",
      marginTop: "62px",
    },
    socialBtn: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "10px 6px",
      borderRadius: "6px",
      maxWidth: "250px",
      cursor: "pointer",
      fontSize: "14px",
      backgroundColor: "#fff",
    },

    googleBtn: {
      color: "#000",
    },

    microsoftBtn: {
      color: "#fff",
      background: "transparent",
      border: "none",
      marginBottom: "90px",
    },
    title: {
      fontSize: "45px",
      fontWeight: "bold",
      lineHeight: "1.1",
    },
    description: {
      fontSize: "18px",
      lineHeight: "1.6",
      maxWidth: "520px",
    },
    registerBtn: {
      padding: "12px 30px",
      fontSize: "16px",
      backgroundColor: "transparent",
      color: "#ffffff",
      border: "2px solid #ffffff",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "600",
      transition: "all 0.3s ease",
      outline: "none",
      display: "inline-block",
      marginTop: "20px",
    },
    loginCard: {
      flex: "1 1 auto",
      border: "1px solid white",
      borderRadius: "12px",
      padding: "40px",
      background: "transparent",
      boxSizing: "border-box",
      position: "relative",
      display: "flex",
      flexDirection: "column",
      marginTop: "50px",
      gap: "20px",
    },
    loginNotice: {
      fontSize: "12px",
      color: "rgba(255,255,255,0.4)",
      position: "absolute",
      top: "20px",
    },
    cardTitle: {
      fontSize: "28px",
      marginBottom: "20px",
      fontWeight: "600",
      marginTop: "50px",
    },
    inputGroup: {
      marginBottom: "25px",
    },
    label: {
      display: "block",
      fontSize: "15px",
      marginBottom: "10px",
      fontWeight: "500",
    },
    
    input: {
      width: "100%",
      padding: "14px",
      background: "transparent",
      border: "1px solid rgba(255, 255, 255, 0.4)",
      borderRadius: "6px",
      color: "#fff",
      fontSize: "16px",
      outline: "none",
      boxSizing: "border-box",
    },
  };

  return (
    <div style={styles.wrapper}>
      {/* 1. Announcement Bar */}
      <div style={styles.announcementBar}>
        Login for the full experience. - For laboratory research use only. Not
        for human consumption.
      </div>

      <div style={{ padding: "0px 20px" }}>
        <section style={styles.heroSection}>
          <div style={styles.contentSide}>
            <h1 style={styles.title}>
              Thank you for <br /> Visiting Modern <br /> Aminos
            </h1>
            <p style={styles.description}>
              At Modern Aminos, we are committed to maintaining a highly
              compliant and researcher-friendly experience. To support this
              commitment, we now require researchers to log in to their user
              account in order to view our full selection of research materials.
              If you do not have an existing account with us please register
              below.
              <br />
              <br />
              <span style={{ fontWeight: "bold", fontSize: "18px" }}>
                Please be advised:{" "}
              </span>
              All compounds and research materials provided by Modern Aminos are
              strictly for laboratory and research use only. They are not
              approved for human consumption by the Food and Drug Administration
              (FDA). These products should not be used for any form of in vivo
              experimentation or for any other non-laboratory purpose. By
              purchasing these products, you acknowledge that they will be used
              exclusively within a controlled and qualified research environment
            </p>

            <button
              style={styles.registerBtn}
              // Hover effect start
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "#f0f4f8"; // Light/White background
                e.target.style.color = "#125e7a"; // Blue text color
              }}
              // Hover effect end
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#ffffff";
              }}
            >
              Register Now
            </button>
          </div>

          {/* 3. Login Card */}
          <div style={styles.loginCard}>
            <h2 style={styles.cardTitle}>Login</h2>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Username or email address *</label>
              <input type="text" style={styles.input} />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password *</label>
              <input type="password" style={styles.input} />
            </div>

            {/* Remember Me */}
            <label style={styles.rememberMe}>
              <input type="checkbox" style={{ cursor: "pointer" }} /> Remember
              Me
            </label>

            {/* Login Button */}

         <button
  style={{
    padding: "14px 20px",
    // Mobile par 100% width, desktop par 25% ya fixed 160px
    width: window.innerWidth <= 768 ? "100%" : "auto",
    maxWidth: window.innerWidth <= 768 ? "100%" : "100px",
    backgroundColor: "#1f5f7a",
    color: "#fff",
    border: "none",
    borderRadius: "50px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    boxSizing: "border-box", // Padding ko width ke andar rakhne ke liye
  }}
>
  Log in
</button>

            {/* Links */}

            <div
              style={styles.linkText}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Lost your password? Register
            </div>

            {/* Social Logins */}
            <button style={{ ...styles.socialBtn, ...styles.googleBtn }}>
              <img
                src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png"
                alt="G"
                width="18"
                style={{ marginRight: "16px" }}
              />
              Continue with <b>Google</b>
            </button>

            <button style={{ ...styles.socialBtn, ...styles.microsoftBtn }}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
                alt="M"
                width="18"
                style={{ marginRight: "16px" }}
              />
              Continue with <b>Microsoft</b>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Hero;
