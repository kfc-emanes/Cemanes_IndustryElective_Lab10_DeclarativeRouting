import { Link, NavLink, Outlet, useLocation } from 'react-router';

export default function DashboardLayout() {
  const location = useLocation();

  // Build simple breadcrumb segments from pathname
  const segments = location.pathname.split('/').filter(Boolean);

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <h3>Student Area</h3>
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}
          >
            Overview
          </NavLink>
          <NavLink
            to="/dashboard/profile"
            className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}
          >
            Profile
          </NavLink>
          <NavLink
            to="/dashboard/lessons/L1"
            className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}
          >
            Lesson 1
          </NavLink>
          <NavLink
            to="/dashboard/lessons/L2"
            className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}
          >
            Lesson 2
          </NavLink>
        </nav>
      </aside>

      <section className="dashboard-content">
        <div className="route-meta">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            {segments.map((seg, idx) => {
              const pathTo = '/' + segments.slice(0, idx + 1).join('/');
              const isLast = idx === segments.length - 1;
              return (
                <span key={pathTo}>
                  {idx > 0 && ' > '}
                  {isLast ? (
                    <strong className="crumb-current">{seg}</strong>
                  ) : (
                    <Link to={pathTo}>{seg}</Link>
                  )}
                </span>
              );
            })}
          </nav>
          <code className="pathname-badge">Path: {location.pathname}</code>
        </div>

        <Outlet />
      </section>
    </div>
  );
}