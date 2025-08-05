import { useUser } from "../context/UserContext";

const Dashboard = () => {
  const { user } = useUser();

  return (
    <div>
      <h1>Dashboard</h1>
      {user ? (
        <div>
          <h2>
            Welcome, {user.name?.first} {user.name?.last}!
          </h2>
          <p>Email: {user.email}</p>
          {user.username && <p>Username: {user.username}</p>}
          {user.phone && <p>Phone: {user.phone}</p>}
        </div>
      ) : (
        <p>No user data available.</p>
      )}
    </div>
  );
};

export default Dashboard;
