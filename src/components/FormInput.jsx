const FormInput = ({ label, value, onChange, theme, isTextarea = false }) => {
  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: `1px solid ${theme === "light" ? "#ddd" : "#555"}`,
    backgroundColor: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    borderRadius: "4px",
  };

  return (
    <div>
      <label
        style={{
          display: "block",
          marginBottom: "5px",
          color: theme === "light" ? "#000" : "#fff",
        }}
      >
        {label}:
      </label>
      {isTextarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
          rows="3"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        />
      )}
    </div>
  );
};

export default FormInput;
