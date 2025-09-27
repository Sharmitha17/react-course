import React, { useState, useEffect } from "react";

const colors = ["red", "green", "blue", "orange", "purple"];

const ColorIndicator = ({ theme }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const color = colors[Math.floor(seconds / 5) % colors.length];

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        borderRadius: "50%",
        width: "100px",
        height: "100px",
        backgroundColor: color,
        color: theme === "light" ? "#000" : "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "18px",
        transition: "background-color 0.5s ease",
      }}
    >
      {seconds}s
    </div>
  );
};

export default ColorIndicator;
