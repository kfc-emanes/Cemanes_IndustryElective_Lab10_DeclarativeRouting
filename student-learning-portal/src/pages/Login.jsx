import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fromLocation = location.state?.from;
  const destination = fromLocation
    ? `${fromLocation.pathname}${fromLocation.search || ''}${fromLocation.hash || ''}`
    : '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim().length < 2) {
      setError('Please enter a name (at least 2 characters).');
      return;
    }

    login(username);
    navigate(destination, { replace: true });
  };

  return (
    <div className="card login-box">
      <h1>Student Sign In</h1>
      {fromLocation && (
        <p className="info-banner">
          Please sign in to continue to <strong>{destination}</strong>.
        </p>
      )}
      <form onSubmit={handleSubmit} className="login-form">
        <label htmlFor="student-name">Student Name</label>
        <input
          id="student-name"
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError('');
          }}
          placeholder="Enter your name"
          className="input"
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn-primary">
          Sign In
        </button>
      </form>
    </div>
  );
}