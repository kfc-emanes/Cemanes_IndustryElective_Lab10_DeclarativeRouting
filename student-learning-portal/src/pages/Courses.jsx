import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { COURSES } from '../data/mockData';

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const category = searchParams.get('category') ?? 'all';

  const updateFilter = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      return next;
    });
  };

  const handleResetFilters = () => {
    setSearchParams({});
  };

  // Memoized filtering (optional on 4 items, valuable when scaling to hundreds of courses)
  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesTitle = course.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || course.category === category;
      return matchesTitle && matchesCategory;
    });
  }, [search, category]);

  return (
    <div>
      <h1>Course Catalog</h1>

      <div className="filter-bar card">
        <input
          type="text"
          value={search}
          onChange={(e) => updateFilter('search', e.target.value)}
          placeholder="Search courses (e.g. react)..."
          className="input"
        />

        <select
          value={category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="select"
        >
          <option value="all">All Categories</option>
          <option value="Programming">Programming</option>
          <option value="Systems">Systems</option>
          <option value="Design">Design</option>
        </select>

        <button type="button" className="btn btn-outline" onClick={handleResetFilters}>
          Reset Filters
        </button>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="card empty-state">
          <p>No courses match your current filters.</p>
          <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="course-grid">
          {filteredCourses.map((course) => (
            <div key={course.id} className="card course-card">
              <span className="badge">{course.category}</span>
              <h3>{course.title}</h3>
              <p className="muted">Code: {course.id} • {course.instructor}</p>
              <p>{course.description}</p>
              <Link to={`/courses/${course.id}`} className="btn btn-primary">
                View Course
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}