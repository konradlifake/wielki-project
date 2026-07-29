import useAuth from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <h2>Student Management System</h2>
      <div className="navbar-right">
        {user && <span>Hi, {user.name}</span>}
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
