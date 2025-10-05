import UserDetails from "./UserDetails";

const UserAvatar = ({ currentUser, theme }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "#007bff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
        }}
      >
        {currentUser?.name?.charAt(0)}
      </div>
      <UserDetails currentUser={currentUser} theme={theme} />
    </div>
  );
};

export default UserAvatar;
