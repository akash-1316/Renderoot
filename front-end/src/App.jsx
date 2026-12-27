
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./sections/Home";
import AboutServices from "./sections/About";
import InternshipSection from "./sections/internshipsection";
import Team from "./sections/Team";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

import Internships from "./pages/internships";
import Apply from "./pages/apply";

import "./styles/global.css";

function MainWebsite() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <AboutServices />
        <InternshipSection />
        <Team />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

function InternshipsPage() {
  return (
    <>
      <Navbar />
      <Internships />
      <Footer />
    </>
  );
}

function ApplyPage() {
  return (
    <>
      <Navbar />
      <Apply />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainWebsite />} />
        <Route path="/internships" element={<InternshipsPage />} />
        <Route path="/apply" element={<ApplyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
