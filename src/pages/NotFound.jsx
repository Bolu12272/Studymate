import "../App.css";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <header className="not-found-header">
        <Link to="/subjects" className="not-found-logo">
          StudyMate
        </Link>
      </header>

      <div className="not-found-content">
        <h1>404</h1>
        <h2>Oops! Page not found</h2>

        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/subjects" className="back-home">
          Go back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
