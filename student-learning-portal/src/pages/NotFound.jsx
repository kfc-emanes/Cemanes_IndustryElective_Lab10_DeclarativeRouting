// src/pages/NotFound.jsx
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="card empty-state">
      <h1>404 — Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Return Home
      </Link>
    </div>
  );
}