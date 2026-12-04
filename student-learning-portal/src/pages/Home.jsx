import { Link } from 'react-router';

export default function Home() {
  return (
    <div className="card hero">
      <h1>Welcome to the Student Learning Portal</h1>
      <p>
        Browse courses, filter by category using URL query parameters, and access protected lessons without page reloads.
      </p>
      <div className="button-row">
        <Link to="/courses" className="btn btn-primary">
          Browse Courses
        </Link>
        <Link to="/dashboard" className="btn btn-outline">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}