import { useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // document title update
  useEffect(() => {
    const path = location.pathname;
    if (path === '/') document.title = 'Home | Student Learning Portal';
    else if (path === '/courses') document.title = 'Courses | Student Learning Portal';
    else if (path.startsWith('/courses/')) document.title = 'Course Details | Student Learning Portal';
    else if (path === '/login') document.title = 'Sign In | Student Learning Portal';
    else if (path.startsWith('/dashboard')) document.title = 'Dashboard | Student Learning Portal';
    else document.title = '404 Not Found | Student Learning Portal';
  }, [location.pathname]);

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <span className="brand">Student Learning Portal</span>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/courses" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Courses
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Dashboard
          </NavLink>
        </nav>

        <div className="auth-actions">
          {user ? (
            <>
              <span className="user-pill">Hi, {user.name}</span>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-primary">
              Login
            </NavLink>
          )}
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}