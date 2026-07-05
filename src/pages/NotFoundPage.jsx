import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";

function NotFoundPage() {
  return (
    <main className="page">
      <SiteHeader />

      <header className="hero">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="intro">
          The page you are looking for does not exist or has been moved.
        </p>
        <p>
          <Link to="/">Back to home</Link>
        </p>
      </header>
    </main>
  );
}

export default NotFoundPage;
