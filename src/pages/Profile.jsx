import React, { useState, useEffect } from "react";

const Profile = () => {
  const [name, setName] = useState("");
  const [savedProfile, setSavedProfile] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem("userProfile"));
    const storedHistory =
      JSON.parse(localStorage.getItem("searchHistory")) || [];

    if (storedProfile) setSavedProfile(storedProfile);
    setHistory(storedHistory);
  }, []);

  const handleCreateProfile = () => {
    const profileData = { name };
    localStorage.setItem("userProfile", JSON.stringify(profileData));
    setSavedProfile(profileData);
    alert("Profile saved!");
  };

  return (
    <div className="profile-page">
      {/* LEFT HALF */}
      <div className="profile-left">
        <h2>Create / View Profile</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleCreateProfile}>
          Save Profile
        </button>

        {savedProfile && (
          <div className="profile-view">
            <h3>Your Profile</h3>
            <p><strong>Name:</strong> {savedProfile.name}</p>
          </div>
        )}
      </div>

      {/* RIGHT HALF */}
      <div className="profile-right">
        <h2>Your Search History</h2>

        {history.length === 0 ? (
          <p>No searches yet</p>
        ) : (
          <ul>
            {history.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Profile;
