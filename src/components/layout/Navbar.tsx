import { useAuth0 } from '@auth0/auth0-react';
import { Link, NavLink } from 'react-router-dom';

export function Navbar() {
  const { isAuthenticated, isLoading, loginWithRedirect, logout, user } = useAuth0();

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        Taskboard
      </Link>

      {isAuthenticated && (
        <nav className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Dashboard
          </NavLink>
          <NavLink to="/tasks/new" className={({ isActive }) => (isActive ? 'active' : '')}>
            New Task
          </NavLink>
        </nav>
      )}

      <div className="navbar__auth">
        {isLoading ? (
          <span className="navbar__status">Loading…</span>
        ) : isAuthenticated ? (
          <>
            {user?.picture && (
              <img className="navbar__avatar" src={user.picture} alt={user.name ?? 'User avatar'} />
            )}
            <span className="navbar__user">{user?.name ?? user?.email}</span>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
            >
              Log out
            </button>
          </>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => loginWithRedirect()}>
            Log in
          </button>
        )}
      </div>
    </header>
  );
}
