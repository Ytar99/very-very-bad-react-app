import { useState } from "react";

import PostHeader from "./PostHeader";
import PostEditor from "./PostEditor";
import PostContent from "./PostContent";

const PostItem = ({
  post,
  author,
  currentUser,
  onDeletePost,
  onUpdatePost,
  theme,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post.title);
  const [editBody, setEditBody] = useState(post.body);

  const handleSave = () => {
    onUpdatePost(post.id, { title: editTitle, body: editBody });
    setIsEditing(false);
  };

  return (
    <div
      style={{
        border: `1px solid ${theme === "light" ? "#ddd" : "#555"}`,
        marginBottom: "20px",
        padding: "20px",
        borderRadius: "8px",
        backgroundColor: theme === "light" ? "#fff" : "#333",
      }}
    >
      <PostHeader
        post={post}
        author={author}
        currentUser={currentUser}
        onDeletePost={onDeletePost}
        onEdit={() => setIsEditing(true)}
        theme={theme}
      />

      {isEditing ? (
        <PostEditor
          editTitle={editTitle}
          editBody={editBody}
          onTitleChange={setEditTitle}
          onBodyChange={setEditBody}
          onSave={handleSave}
          onCancel={() => {
            setIsEditing(false);
            setEditTitle(post.title);
            setEditBody(post.body);
          }}
          theme={theme}
        />
      ) : (
        <PostContent post={post} theme={theme} />
      )}
    </div>
  );
};

export default PostItem;
