import React from "react";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Project.jsx";
import Certificates from "./components/Certificates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="bg-blue-100 min-h-screen">
      <Header />
      <Navbar />

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certificates />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;