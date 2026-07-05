import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import SiteHeader from "../components/SiteHeader";
import { db } from "../firebase";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const postsCollection = collection(db, "posts");
      const postsSnapshot = await getDocs(postsCollection);
      const postsList = postsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postsList);
      setIsLoading(false);
    };

    fetchPosts();
  }, []);

  return (
    <main className="page">
      <SiteHeader />

      <header className="hero">
        <p className="eyebrow">React + Firebase Blog</p>
        <h1>My Small Blog</h1>
        <p className="intro">
          This is our first static home page. In the next steps, we will connect
          real data and an admin flow.
        </p>
      </header>

      <section className="posts-section">
        <div className="section-heading">
          <h2>Latest Posts</h2>
          <span>{posts.length} articles</span>
        </div>

        <div className="posts-list">
          {isLoading ? (
            <p>Loading posts...</p>
          ) : posts.length === 0 ? (
            <p>No posts yet.</p>
          ) : (
            posts.map((post) => (
              <article key={post.id} className="post-card">
                {post.imageUrl ? (
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="post-card-image"
                  />
                ) : null}
                <p className="post-date">{post.date}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link to={`/post/${post.id}`} className="read-more">
                  Read more
                </Link>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
