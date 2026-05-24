import { Edit3, LogOut, UserRound } from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">
          <span className="brand-mark">B</span>
          <span>Blog Platform</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/">Posts</NavLink>
          {user ? (
            <>
              <NavLink className="icon-link" to="/posts/new">
                <Edit3 size={18} />
                <span>Write</span>
              </NavLink>
              <NavLink className="icon-link" to="/account">
                <UserRound size={18} />
                <span>Account</span>
              </NavLink>
              <button className="ghost-button icon-link" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink className="primary-nav" to="/register">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
}
