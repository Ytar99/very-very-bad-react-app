const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "5px 10px",
        backgroundColor: theme === "light" ? "#333" : "#f5f5f5",
        color: theme === "light" ? "#fff" : "#000",
      }}
    >
      {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
};

export default ThemeToggle;
