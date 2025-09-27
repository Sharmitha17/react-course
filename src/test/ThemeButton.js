import React from "react";

const ThemeButton = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 20px",
        margin: "20px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
        backgroundColor: theme === "light" ? "#444" : "#ddd",
        color: theme === "light" ? "#fff" : "#000",
      }}
    >
      Switch to {theme === "light" ? "Dark" : "Light"} Theme
    </button>
  );
};

export default ThemeButton;
