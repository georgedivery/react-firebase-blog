import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { Link, useParams } from "react-router-dom";

import SiteHeader from "../components/SiteHeader";
import { db } from "../firebase";

function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      const postRef = doc(db, "posts", id);
      const postSnapshot = await getDoc(postRef);

      if (postSnapshot.exists()) {
        setPost({
          id: postSnapshot.id,
          ...postSnapshot.data(),
        });
      }

      setIsLoading(false);
    };

    fetchPost();
  }, [id]);

  if (isLoading) {
    return (
      <main className="page">
        <SiteHeader />
        <section className="post-page-state">
          <p className="eyebrow">Loading</p>
          <h1>Loading post...</h1>
        </section>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="page">
        <SiteHeader />
        <section className="post-page-state">
          <p className="eyebrow">Not Found</p>
          <h1>Post not found</h1>
          <Link to="/" className="back-link">
            Back to home
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <SiteHeader />

      <article className="post-page">
        <Link to="/" className="back-link">
          Back to home
        </Link>

        <header className="post-page-header">
          <p className="post-date">{post.date}</p>
          <h1>{post.title}</h1>
          <p className="post-excerpt">{post.excerpt}</p>
        </header>

        {post.imageUrl ? (
          <img src={post.imageUrl} alt={post.title} className="post-page-image" />
        ) : null}

        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </main>
  );
}

export default PostPage;
