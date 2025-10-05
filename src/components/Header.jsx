import UserSection from "./UserSection";

const Header = ({ currentUser, theme, toggleTheme }) => {
  return (
    <header
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#f5f5f5" : "#333",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>My Blog</h1>
        <UserSection
          currentUser={currentUser}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </div>
    </header>
  );
};

export default Header;
