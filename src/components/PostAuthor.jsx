const PostAuthor = ({ author, theme }) => {
  return (
    <div
      style={{
        color: theme === "light" ? "#666" : "#aaa",
        fontSize: "14px",
      }}
    >
      By {author?.name || "Unknown"}
    </div>
  );
};

export default PostAuthor;
