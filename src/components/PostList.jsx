import PostItem from "./PostItem";

const PostList = ({
  posts,
  users,
  currentUser,
  onDeletePost,
  onUpdatePost,
  theme,
}) => {
  return (
    <div>
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          author={users.find((user) => user.id === post.userId)}
          currentUser={currentUser}
          onDeletePost={onDeletePost}
          onUpdatePost={onUpdatePost}
          theme={theme}
        />
      ))}
    </div>
  );
};

export default PostList;
