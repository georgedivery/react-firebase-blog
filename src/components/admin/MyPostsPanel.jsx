import { Link } from "react-router-dom";

function MyPostsPanel({ isPostsLoading, posts, handleDeletePost }) {
  return (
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

              <Link to={`/post/${post.id}`} className="admin-post-title">
                {post.title}
              </Link>

              <button
                type="button"
                className="admin-delete-button"
                onClick={() => handleDeletePost(post.id)}
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyPostsPanel;
