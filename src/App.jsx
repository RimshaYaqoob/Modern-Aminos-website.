import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";
import Guarantee from "./components/Guarantee";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App() {
  const appStyle = {
    backgroundColor: "#F3F3FF", // Aapka required background color
    minHeight: "100vh",        // Puri screen cover karne ke liye
    width: "100%",
    margin: 0,
    padding: 0,
    overflowX: "hidden"       // Horizontal scrolling se bachne ke liye
  };

  return (
    <div style={appStyle}>
      <Navbar />
      <Hero />
      <Guarantee />
      <FeatureSection/>
      <Footer/>
    </div>
  );
}

export default App;