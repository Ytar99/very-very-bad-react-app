import PostAuthor from "./PostAuthor";
import PostActions from "./PostActions";

const PostHeader = ({
  post,
  author,
  currentUser,
  onDeletePost,
  onEdit,
  theme,
}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "15px",
        borderBottom: `1px solid ${theme === "light" ? "#eee" : "#444"}`,
        paddingBottom: "10px",
      }}
    >
      <PostAuthor author={author} theme={theme} />
      <PostActions
        post={post}
        currentUser={currentUser}
        onDeletePost={onDeletePost}
        onEdit={onEdit}
        theme={theme}
      />
    </div>
  );
};

export default PostHeader;
