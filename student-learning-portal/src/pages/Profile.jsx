import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1>Student Profile</h1>
      <p><strong>Name:</strong> {user?.name}</p>
      <p><strong>Student ID:</strong> {user?.studentId}</p>
      <p><strong>Program:</strong> {user?.program}</p>
    </div>
  );
}