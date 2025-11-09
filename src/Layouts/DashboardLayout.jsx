import { Link, Outlet, useLocation } from 'react-router';
import { useAuth } from '../Providers/AuthProvider';

const DashboardLayout = () => {
  const location = useLocation();
  const { user } = useAuth();

  const menuItems = [
    { path: '/dashboard/add-course', label: 'Add Course', icon: '➕' },
    { path: '/dashboard/my-courses', label: 'My Courses', icon: '📚' },
    { path: '/dashboard/my-enrolled', label: 'My Enrolled', icon: '🎓' }
  ];

  return (
    <div className="min-h-screen bg-base-100">
      <div className="drawer lg:drawer-open">
        <input id="drawer-toggle" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col">
          {/* Navbar */}
          <div className="navbar bg-base-200 lg:hidden">
            <div className="flex-none">
              <label htmlFor="drawer-toggle" className="btn btn-square btn-ghost">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block w-5 h-5 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            <div className="flex-1">
              <Link to="/" className="btn btn-ghost text-xl">
                SkillSphere
              </Link>
            </div>
          </div>

          {/* Page content */}
          <div className="flex-1 p-4">
            <Outlet />
          </div>
        </div>

        {/* Sidebar */}
        <div className="drawer-side">
          <label htmlFor="drawer-toggle" className="drawer-overlay"></label>
          <aside className="w-64 min-h-full bg-base-200">
            <div className="p-4">
              <Link to="/" className="btn btn-ghost text-xl font-bold w-full justify-start">
                SkillSphere
              </Link>
            </div>
            <ul className="menu p-4 w-full">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={location.pathname === item.path ? 'active' : ''}
                  >
                    <span className="text-xl mr-2">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="p-4 border-t border-base-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="avatar">
                  <div className="w-10 rounded-full">
                    <img
                      src={user?.photoURL || 'https://i.ibb.co/5GzXgmq/avatar.png'}
                      alt={user?.displayName || 'User'}
                    />
                  </div>
                </div>
                <div>
                  <p className="font-semibold">{user?.displayName || 'User'}</p>
                  <p className="text-sm text-base-content/70">{user?.email}</p>
                </div>
              </div>
              <Link to="/" className="btn btn-outline btn-sm w-full">
                Back to Home
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
