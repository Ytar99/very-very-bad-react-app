import ActionButton from "./ActionButton";

const PostActions = ({ post, currentUser, onDeletePost, onEdit, theme }) => {
  const canEdit = currentUser && currentUser.id === post.userId;

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {canEdit && (
        <>
          <ActionButton onClick={onEdit} theme={theme}>
            Edit
          </ActionButton>
          <ActionButton
            onClick={() => onDeletePost(post.id)}
            theme={theme}
            dangerous
          >
            Delete
          </ActionButton>
        </>
      )}
    </div>
  );
};

export default PostActions;
