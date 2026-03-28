import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white/5 backdrop-blur-md border-b border-white/10">
        <h1 className="text-2xl font-bold text-pink-500">React Project</h1>

        <div className="flex gap-6 items-center">
          <button className="hover:text-pink-400 transition">Explore</button>
          <button className="hover:text-blue-400 transition">Profile</button>
          <button className="px-4 py-2 bg-pink-500 rounded-full hover:bg-pink-600 transition">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mt-24 px-6 fade-in">
        <h1 className="text-5xl md:text-6xl font-extrabold">
          DESIGN BETTER. <br />
          <span className="text-pink-500">BUILD FASTER.</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl text-lg">
          A modern React platform to explore projects, manage profiles, and collaborate.
        </p>

        {/* Input */}
        <div className="mt-8 flex bg-white/10 backdrop-blur-lg rounded-full p-2 shadow-xl">
          <input
            type="text"
            placeholder="Your email address"
            className="bg-transparent px-4 outline-none text-white w-64"
          />
          <button onClick={() => navigate("/home")} className="bg-pink-500 px-6 py-2 rounded-full hover:bg-pink-600 transition">
            Get Started
          </button>
        </div>
      </section>

      {/* Explore + Profile in Middle */}
      <section className="flex justify-center gap-10 mt-20 flex-wrap px-6">

        {/* Explore */}
        <div className="w-80 p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-xl hover:scale-105 transition float">
          <h2 className="text-2xl font-bold text-pink-400">Explore</h2>
          <p className="mt-3 text-gray-300">
            Discover trending React projects, UI templates, and components.
          </p>
          <button onClick={() => navigate("/home")}  className="mt-4 px-4 py-2 bg-pink-500 rounded-lg hover:bg-pink-600 transition">
            Explore Now
          </button>
        </div>

        {/* Profile */}
        <div className="w-80 p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-xl hover:scale-105 transition float">
          <h2 className="text-2xl font-bold text-blue-400">Profile</h2>
          <p className="mt-3 text-gray-300">
            Manage your profile, saved projects, and collaborations.
          </p>
          <button onClick={()=>{navigate("/profile")}} className="mt-4 px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition">
            View Profile
          </button>
        </div>

      </section>
    </div>
  );
};

export default HomePage;