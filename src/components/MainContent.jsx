import { useState } from "react";

import PostForm from "./PostForm";
import PostList from "./PostList";

const MainContent = ({
  posts,
  users,
  currentUser,
  onAddPost,
  onDeletePost,
  onUpdatePost,
  theme,
}) => {
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPostTitle.trim()) {
      onAddPost(newPostTitle, newPostBody);
      setNewPostTitle("");
      setNewPostBody("");
    }
  };

  return (
    <main style={{ padding: "20px" }}>
      <PostForm
        newPostTitle={newPostTitle}
        newPostBody={newPostBody}
        onTitleChange={setNewPostTitle}
        onBodyChange={setNewPostBody}
        onSubmit={handleSubmit}
        theme={theme}
      />
      <PostList
        posts={posts}
        users={users}
        currentUser={currentUser}
        onDeletePost={onDeletePost}
        onUpdatePost={onUpdatePost}
        theme={theme}
      />
    </main>
  );
};

export default MainContent;
