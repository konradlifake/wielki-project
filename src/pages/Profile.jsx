import useAuth from "../hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Profile</h2>
      <div className="details-box">
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>
    </div>
  );
}
