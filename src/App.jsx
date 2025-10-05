import { useState, useEffect } from "react";

import Header from "./components/Header";
import MainContent from "./components/MainContent";

import "./styles.css";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [theme, setTheme] = useState("light");

  // Сложный эффект с множественными запросами
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [postsResponse, usersResponse] = await Promise.all([
          fetch("https://jsonplaceholder.typicode.com/posts"),
          fetch("https://jsonplaceholder.typicode.com/users"),
        ]);

        const postsData = await postsResponse.json();
        const usersData = await usersResponse.json();

        setPosts(postsData.slice(0, 10));
        setUsers(usersData);
        setCurrentUser(usersData[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const addPost = async (title, body) => {
    const newPost = {
      title,
      body,
      userId: currentUser.id,
    };

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPost),
        }
      );
      const data = await response.json();
      setPosts((prev) => [{ ...data, id: Date.now() }, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  const deletePost = (postId) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  };

  const updatePost = (postId, updates) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, ...updates } : post))
    );
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className={`app ${theme}`}>
      <Header
        currentUser={currentUser}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <MainContent
        posts={posts}
        users={users}
        currentUser={currentUser}
        onAddPost={addPost}
        onDeletePost={deletePost}
        onUpdatePost={updatePost}
        theme={theme}
      />
    </div>
  );
};

export default App;
