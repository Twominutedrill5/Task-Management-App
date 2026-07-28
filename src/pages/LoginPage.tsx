import { useAuth0 } from '@auth0/auth0-react';
import { Navigate } from 'react-router-dom';

/**
 * Landing/login page. Auth0's Universal Login handles the actual
 * registration and sign-in forms, so this page's job is just to offer
 * "Log in" / "Sign up" entry points and redirect once authenticated.
 */
export function LoginPage() {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  if (isLoading) {
    return <div className="page-status">Loading…</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-page">
      <h1>Welcome to Taskboard</h1>
      <p>Sign in to create, track, and manage your tasks.</p>
      <div className="login-page__actions">
        <button type="button" className="btn btn--primary" onClick={() => loginWithRedirect()}>
          Log in
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() =>
            loginWithRedirect({ authorizationParams: { screen_hint: 'signup' } })
          }
        >
          Create an account
        </button>
      </div>
    </div>
  );
}
