import { Link, useParams } from 'react-router';
import { LESSONS } from '../data/mockData';

export default function LessonDetails() {
  const { lessonId } = useParams();
  const lesson = LESSONS.find((l) => l.id.toLowerCase() === lessonId.toLowerCase());

  if (!lesson) {
    return (
      <div className="card empty-state">
        <h2>Lesson Not Found</h2>
        <p>Lesson ID <strong>"{lessonId}"</strong> does not exist.</p>
        <Link to="/dashboard" className="btn btn-primary">
          Back to Dashboard Overview
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <span className="badge">{lesson.duration}</span>
      <h1>{lesson.title}</h1>
      <p>{lesson.summary}</p>
      <div className="button-row">
        {LESSONS.map((l) => (
          <Link key={l.id} to={`/dashboard/lessons/${l.id}`} className="btn btn-outline">
            {l.id}
          </Link>
        ))}
      </div>
    </div>
  );
}