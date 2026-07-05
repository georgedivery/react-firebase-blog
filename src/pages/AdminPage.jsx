import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import SiteHeader from "../components/SiteHeader";
import "react-datepicker/dist/react-datepicker.css";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";

const adminTabs = [
  { id: "info", label: "Info" },
  { id: "add-post", label: "Add Post" },
  { id: "my-posts", label: "My Posts" },
];

function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("info");

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [posts, setPosts] = useState([]);
  const [isPostsLoading, setIsPostsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      const postsSnapshot = await getDocs(collection(db, "posts"));
      const postsList = postsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postsList);
      setIsPostsLoading(false);
    };

    fetchPosts();
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();

    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );

    setUser(userCredential.user);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const handleCreatePost = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "posts"), {
        title,
        excerpt,
        content,
        date: date ? date.toLocaleDateString("en-GB") : "",
      });

      const postsSnapshot = await getDocs(collection(db, "posts"));
      const postsList = postsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postsList);
      setTitle("");
      setExcerpt("");
      setContent("");
      setDate(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page">
      <SiteHeader />

      <header className="hero">
        <p className="eyebrow">Admin Access</p>
        <h1>Blog Admin</h1>
        <p className="intro">
          Sign in with your admin account to manage posts and publish updates.
        </p>
      </header>

      <section className="admin-layout">
        <aside className="admin-sidebar">
          <p className="admin-sidebar-label">Admin navigation</p>

          <nav className="admin-sidebar-nav">
            {adminTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={
                  activeTab === tab.id
                    ? "admin-sidebar-button admin-sidebar-button-active"
                    : "admin-sidebar-button"
                }
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="admin-content">
          {activeTab === "info" ? (
            <section className="login-section admin-content-panel">
              <h2>Admin Login</h2>
              <p className="login-copy">
                Use your admin account to create and manage blog posts.
              </p>

              {isAuthLoading ? (
                <p className="login-status">Checking session...</p>
              ) : user ? (
                <div className="admin-panel-preview">
                  <p className="admin-badge">Admin session active</p>
                  <p className="admin-email">Logged in as {user.email}</p>
                  <p className="admin-note">
                    You are ready to create and review posts.
                  </p>
                  <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <form className="login-form" onSubmit={handleLogin}>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />

                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />

                  <button type="submit">Log in</button>
                </form>
              )}
            </section>
          ) : null}

          {activeTab === "add-post" ? (
            <section className="create-new-post-section admin-content-panel">
              <div className="admin-panel-heading">
                <h2>Add Post</h2>
                <p>Write a new post and publish it to your home page feed.</p>
              </div>

              <form className="post-form" onSubmit={handleCreatePost}>
                <input
                  type="text"
                  placeholder="Post title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />

                <DatePicker
                  selected={date}
                  onChange={(selectedDate) => setDate(selectedDate)}
                  dateFormat="dd.MM.yyyy"
                  placeholderText="Publish date"
                  className="date-picker-input"
                  wrapperClassName="date-picker-wrapper"
                  calendarClassName="blog-datepicker"
                  popperClassName="blog-datepicker-popper"
                  showPopperArrow={false}
                />

                <input
                  type="text"
                  placeholder="Short excerpt"
                  value={excerpt}
                  onChange={(event) => setExcerpt(event.target.value)}
                />

                <textarea
                  placeholder="Post content"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                />

                <button
                  type="submit"
                  className="post-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating..." : "Create post"}
                </button>
              </form>
            </section>
          ) : null}

          {activeTab === "my-posts" ? (
            <section className="admin-posts-panel admin-content-panel">
              <div className="admin-panel-heading">
                <h2>My Posts</h2>
                <p>Quick title list from Firestore.</p>
              </div>

              {isPostsLoading ? (
                <p className="login-status">Loading posts...</p>
              ) : posts.length === 0 ? (
                <p className="login-status">No posts yet.</p>
              ) : (
                <div className="admin-posts-list">
                  {posts.map((post, index) => (
                    <article key={post.id} className="admin-post-row">
                      <span className="admin-post-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="admin-post-title">{post.title}</p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          ) : null}
        </div>
      </section>
    </main>
  );
}

export default AdminPage;
