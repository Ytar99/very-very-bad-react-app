const ActionButton = ({ onClick, children, theme, dangerous = false }) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "5px 10px",
        backgroundColor: dangerous
          ? theme === "light"
            ? "#dc3545"
            : "#c82333"
          : theme === "light"
          ? "#6c757d"
          : "#5a6268",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "12px",
      }}
    >
      {children}
    </button>
  );
};

export default ActionButton;
