import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { LESSONS } from '../data/mockData';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1>Dashboard Overview</h1>
      <p>Welcome back, <strong>{user?.name}</strong>. Select a lesson below:</p>
      <ul className="lesson-list">
        {LESSONS.map((lesson) => (
          <li key={lesson.id}>
            <Link to={`/dashboard/lessons/${lesson.id}`}>
              {lesson.title} ({lesson.duration})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}