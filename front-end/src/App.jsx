import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./sections/Home";
import AboutServices from "./sections/About";
import Team from "./sections/Team";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

import "./styles/global.css";

function App() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Website Sections */}
      <main>
        {/* Home / Hero Section */}
        <Home />

        {/* About & Services Section */}
        <AboutServices />

        {/* Team Section */}
        <Team />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Website Footer */}
      <Footer />
    </>
  );
}

export default App;