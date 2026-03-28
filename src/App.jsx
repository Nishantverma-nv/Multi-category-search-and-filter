import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import WelcomePanda from "./components/WelcomePanda";
import HomePage from "./components/HomePage";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <>
      <WelcomePanda />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/home" element={<Home />} />
      
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App;
