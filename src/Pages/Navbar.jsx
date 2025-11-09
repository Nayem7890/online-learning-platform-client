import { Link, useNavigate } from 'react-router';
import { useAuth } from '../Providers/AuthProvider';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="navbar bg-base-100 shadow-lg">
      <div className="container mx-auto">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl font-bold">
            SkillSphere
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li>
              <Link to="/" className="btn btn-ghost">Home</Link>
            </li>
            <li>
              <Link to="/courses" className="btn btn-ghost">Courses</Link>
            </li>
            {user && (
              <li>
                <Link to="/dashboard/my-courses" className="btn btn-ghost">Dashboard</Link>
              </li>
            )}
            <li>
              <button onClick={toggleTheme} className="btn btn-ghost">
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
            </li>
            {user ? (
              <li className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full">
                    <img
                      alt="User"
                      src={user.photoURL || 'https://i.ibb.co/5GzXgmq/avatar.png'}
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
                >
                  <li>
                    <span className="justify-between">
                      {user.displayName || 'User'}
                    </span>
                  </li>
                  <li>
                    <span>{user.email}</span>
                  </li>
                  <li>
                    <button onClick={handleLogout}>Logout</button>
                  </li>
                </ul>
              </li>
            ) : (
              <li>
                <Link to="/login" className="btn btn-primary">Login</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
