import ThemeToggle from "./ThemeToggle";
import UserInfo from "./UserInfo";

const UserSection = ({ currentUser, theme, toggleTheme }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <UserInfo currentUser={currentUser} theme={theme} />
    </div>
  );
};

export default UserSection;
