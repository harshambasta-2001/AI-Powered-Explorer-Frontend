import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

    return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      {/* Left: Logo */}
      <h1 className="text-xl font-semibold">AI Explorer</h1>

      {/* Right: Links */}
      <div className="flex items-center justify-center">
        <ul className="flex items-center space-x-8 list-none m-0 p-0">
          <li>
            <Link to="/" className="hover:text-gray-300">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/tasks" className="hover:text-gray-300">
              Tasks
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}