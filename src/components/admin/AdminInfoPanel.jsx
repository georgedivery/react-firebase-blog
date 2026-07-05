function AdminInfoPanel({
  isAuthLoading,
  user,
  email,
  password,
  setEmail,
  setPassword,
  handleLogin,
  handleLogout,
}) {
  return (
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
  );
}

export default AdminInfoPanel;