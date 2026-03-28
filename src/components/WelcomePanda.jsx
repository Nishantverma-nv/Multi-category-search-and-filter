import React, { useEffect, useState } from "react";

const WelcomePanda = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="panda-overlay">
      <div className="panda-box">
        <div className="panda">🐼</div>
        <p>Welcome dear user 💖</p>
      </div>
    </div>
  );
};

export default WelcomePanda;
