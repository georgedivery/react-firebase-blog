import './App.css'

const samplePosts = [
  {
    id: 1,
    title: 'Building a Small React and Firebase Blog',
    excerpt: 'This is a sample post for the home page. Later, these posts will come from Firebase.',
    date: 'July 5, 2026',
  },
  {
    id: 2,
    title: 'Why We Start with Static Data',
    excerpt: 'We begin with simple sample data so the UI is clear before adding authentication and a database.',
    date: 'July 5, 2026',
  },
]

function App() {
  return (
    <main className="page">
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
          <span>2 sample articles</span>
        </div>

        <div className="posts-list">
          {samplePosts.map((post) => (
            <article key={post.id} className="post-card">
              <p className="post-date">{post.date}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <button type="button" className="read-more">
                Read more
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
