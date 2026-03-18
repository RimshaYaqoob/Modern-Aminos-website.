import React, { useState, useEffect } from "react";
import chemistory from "../assets/chemistory.webp";
import lab from "../assets/lab.webp";

const Guarantee = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const styles = {
    guaranteeSection: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      textAlign: "center",
      padding: "40px 0",
    },
    gridContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "40px",
      alignItems: "center",
      marginTop: "20px",
      textAlign: "left",
      padding: "0 5%", // Padding thodi barhayi hai mobile look ke liye
    },
    imageContainer: {
      flex: "1 1 450px",
    },
    featureImg: {
      width: "100%",
      borderRadius: "12px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    },
    lab: {
      width: "100%",
      borderRadius: "12px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    },
    textContainer: {
      flex: "1 1 450px",
      marginTop: isMobile ? "20px" : "-75px", 
      padding: isMobile ? "0 10px" : "0",
    },
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",

    headingMain: {
      fontSize: isMobile ? "32px" : "40px",
      color: "#000",
      marginBottom: "20px"
    }
  };

  return (
    <div style={{ width: "100%", overflowX: "hidden" }}>
      {/* 3. Guarantee Section */}
      <section style={styles.guaranteeSection}>
        <h2 style={styles.headingMain}>
          The Modern Aminos Guarantee
        </h2>
        
        <div style={styles.gridContainer}>
          <div style={styles.imageContainer}>
            <img src={chemistory} alt="Lab" style={styles.featureImg} />
          </div>
          <div style={styles.textContainer}>
            <h3 style={{ fontSize: "28px", marginBottom: "15px", marginTop: "45px" }}>
              3rd Party Multi Vial Batch Tested
            </h3>
            <p style={{ lineHeight: "1.7", color: "#555" }}>
         
              At Modern Aminos, we prioritize the quality and authenticity of every product we offer. Each product undergoes third-party, multi-vial batch testing to verify purity, compound identity, quantity, and endotoxin levels. In addition to this rigorous testing process, every vial includes a unique batch number, allowing you to directly match your product to its corresponding laboratory testing report.
            </p>
            <p style={{ fontWeight: "bold", marginTop: "20px" }}>
              Login for the full experience.
            </p>
            <button
              style={{
                padding: "12px 30px",
                backgroundColor: "#125e7a",
                color: "#fff",
                border: "none",
                borderRadius: "50px",
                marginTop: "15px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </div>
        </div>
      </section>
      {/* Experience section */}
<section style={{ 
  padding: isMobile ? "40px 20px" : "60px 5%", 
}}>
  <div style={{
    display: "flex",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    flexDirection: isMobile ? "column-reverse" : "row",
    alignItems: "center", // Vertical alignment center
    justifyContent: "space-between",
    gap: isMobile ? "30px" : "60px" // Image aur text ke darmiyan space
  }}>
    
    {/* Text Side */}
    <div style={{ flex: "1" }}>
      <h3 style={{ 
        fontSize: isMobile ? "20px" : "28px", 
        color: "#0a3d52", // Dark blue color
        fontWeight: "700",
        lineHeight: "1.2",
        marginBottom: "20px"
      }}>
        Customer Service and Experience Always Comes First
      </h3>
      <p style={{ 
        lineHeight: "1.7", 
        color: "#555", 
        fontSize: "16px",
        marginBottom: "25px"
      }}>
        We understand that even though high quality research materials allows for the 
        best most reliable results in laboratory settings, things like slow shipping, 
        and poor customer service can make already tedious research more of a headache. 
        That is why here at Modern Aminos our customer service and shipping teams 
        work around the clock to ensure that you are getting your material fast, 
        and any shipping related inquiries handled.
      </p>
      <p style={{ 
        fontWeight: "bold", 
        fontSize: "18px", 
        color: "#0a3d52",
        marginBottom: "15px"
      }}>
        Login for the full experience.
      </p>
      


          <button
              style={{
                padding: "12px 30px",
                backgroundColor: "#125e7a",
                color: "#fff",
                border: "none",
                borderRadius: "50px",
                marginTop: "15px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
    </div>

    {/* Image Side */}
    <div style={{ 
      flex: "1",
      textAlign: "right" // Desktop par image right pe ho
    }}>
      <img 
        src={lab} 
        alt="Lab" 
        style={{
          width: "100%",
          maxWidth: "600px",
          borderRadius: "20px", // Rounded corners as per image
          boxShadow: "0 15px 40px rgba(0,0,0,0.12)" // Subtle shadow
        }} 
      />
    </div>

  </div>
</section>

    </div>
  );
};

export default Guarantee;