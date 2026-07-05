import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../firebase";

function SiteHeader() {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        My Blog
      </NavLink>

      <nav className="site-nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          Admin
        </NavLink>
      </nav>

      <div className="header-actions">
        {isAuthLoading ? (
          <span className="header-status">Checking...</span>
        ) : user ? (
          <NavLink to="/admin" className="profile-link" aria-label="Admin profile">
            <span className="profile-icon">
              {user.email?.charAt(0).toUpperCase() || "A"}
            </span>
          </NavLink>
        ) : (
          <NavLink to="/admin" className="login-link">
            Log in
          </NavLink>
        )}
      </div>
    </header>
  );
}

export default SiteHeader;
