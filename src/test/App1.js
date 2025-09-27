import React, { useState, useEffect } from "react";

const App = () => {
  // Theme state
  const [theme, setTheme] = useState("light");

  // Timer state
  const [seconds, setSeconds] = useState(0);

  // Colors for the timer indicator
  const colors = ["red", "green", "blue", "orange", "purple"];

  // Increment seconds every 1 second
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Toggle theme function
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // Styles
  const appStyle = {
    backgroundColor: theme === "light" ? "#ffffff" : "#222222",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: theme === "light" ? "#444" : "#ddd",
    color: theme === "light" ? "#fff" : "#000",
  };

  const indicatorStyle = {
    marginTop: "20px",
    padding: "20px",
    borderRadius: "50%",
    width: "100px",
    height: "100px",
    backgroundColor: colors[Math.floor(seconds / 5) % colors.length],
    color: theme === "light" ? "#000" : "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px",
    transition: "background-color 0.5s ease",
  };

  return (
    <div style={appStyle}>
      <h1>Theme & Timer Demo</h1>
      <button onClick={toggleTheme} style={buttonStyle}>
        Switch to {theme === "light" ? "Dark" : "Light"} Theme
      </button>
      <div style={indicatorStyle}>{seconds}s</div>
    </div>
  );
};

export default App;
