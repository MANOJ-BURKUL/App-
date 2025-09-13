import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center bg-gray-800 text-white px-6 py-3">
      {/* Left side: App name */}
      <div>
        <Link to="/" className="font-bold text-lg">My App</Link>
      </div>

      {/* Middle: Role-based links */}
      <div className="flex gap-4">
        {!user && (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/signup" className="hover:underline">Signup</Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin" className="hover:underline">Admin Dashboard</Link>
        )}

        {user?.role === "owner" && (
          <Link to="/owner" className="hover:underline">Owner Dashboard</Link>
        )}

        {user?.role === "user" && (
          <Link to="/stores" className="hover:underline">Browse Stores</Link>
        )}
      </div>

      {/* Right side: User info / Logout */}
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <span>{user.email} ({user.role})</span>
            <button 
              onClick={handleLogout} 
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        ) : (
          <span>Guest</span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
