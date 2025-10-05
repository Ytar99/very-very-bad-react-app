const PostContent = ({ post, theme }) => {
  return (
    <div>
      <h3
        style={{
          margin: "0 0 10px 0",
          color: theme === "light" ? "#000" : "#fff",
        }}
      >
        {post.title}
      </h3>
      <p
        style={{
          margin: 0,
          color: theme === "light" ? "#333" : "#ccc",
          lineHeight: "1.5",
        }}
      >
        {post.body}
      </p>
    </div>
  );
};

export default PostContent;
