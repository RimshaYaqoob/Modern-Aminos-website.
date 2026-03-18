import React from 'react';
import assurance from '../assets/assurance.webp';
import fast from '../assets/fast.webp';
import support from '../assets/support.png';
const FeatureSection = () => {
  const features = [
    { id: 1, icon: assurance, title: "Third party tested", desc: "Third Party Multi Vial Batch Tested: Our products undergo rigorous testing to ensure exceptional safety, purity, and quality." },
    { id: 2, icon: fast, title: "Fast Shipping", desc: "Same-Day Shipping Monday through Friday when you order before 12 PM CST! Reliable shipping to ensure your order arrives without delay." },
    { id: 3, icon: support, title: "24/7 Customer Support", desc: "Our dedicated customer service team is available Monday through Friday to ensure your needs are handled quickly." }
  ];

  const styles = {
    section: {
      padding: '80px 40px', 
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    container: {
      display: 'flex',
      flexDirection: 'row', 
      justifyContent: 'center', 
      alignItems: 'stretch', 
      gap: '20px', 
      maxWidth: '1200px',
      width: '100%',
    },
    card: {
      backgroundColor: '#002434',
      color: '#ffffff',
      padding: '40px 25px',
      borderRadius: '24px',
      flex: '1', 
      maxWidth: '380px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    },
    iconImage: {
      width: '70px',
      height: '70px',
      objectFit: 'contain',
      marginBottom: '20px'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    description: {
      fontSize: '14px',
      color: '#d1d5db',
      lineHeight: '1.6'
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {features.map((item) => (
          <div key={item.id} style={styles.card}>
            <img src={item.icon} alt={item.title} style={styles.iconImage} />
            <h2 style={styles.title}>{item.title}</h2>
            <p style={styles.description}>{item.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="flex-direction: row"] {
            flex-direction: column !important;
            align-items: center !important;
          }
          section {
            padding: 40px 20px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FeatureSection;