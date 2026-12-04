import { Link, useParams } from 'react-router';
import { COURSES } from '../data/mockData';

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = COURSES.find((c) => c.id.toLowerCase() === courseId.toLowerCase());

  if (!course) {
    return (
      <div className="card empty-state">
        <h2>Course Not Found</h2>
        <p>
          No course matches the ID <strong>"{courseId}"</strong>.
        </p>
        <Link to="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <span className="badge">{course.category}</span>
      <h1>{course.title}</h1>
      <p className="muted">Course ID: {course.id} | Instructor: {course.instructor}</p>
      <p>{course.description}</p>
      <div className="button-row">
        <Link to="/courses" className="btn btn-outline">
          ← All Courses
        </Link>
        <Link to="/dashboard/lessons/L1" className="btn btn-primary">
          Start Lessons
        </Link>
      </div>
    </div>
  );
}