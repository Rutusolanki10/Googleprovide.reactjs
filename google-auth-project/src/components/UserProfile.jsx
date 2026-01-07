export default function UserProfile({ user, onLogout }) {
  return (
    <div>
      <h2>Welcome, {user.displayName || user.email}</h2>
      {user.photoURL && (
        <img
          src={user.photoURL}
          alt="User Avatar"
          style={{ width: "80px", borderRadius: "50%", margin: "10px 0" }}
        />
      )}
      <button onClick={onLogout}>Sign Out</button>
    </div>
  );
}
    