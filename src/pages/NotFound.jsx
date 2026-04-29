import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page">
      <div className="empty-state">
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>

        <Link to="/" className="button-link">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
