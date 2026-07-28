import { useAuth0 } from '@auth0/auth0-react';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Wraps a page and only renders it once Auth0 confirms the user is
 * authenticated. Redirects to the Auth0 login flow otherwise, and shows
 * a lightweight loading state while Auth0 is still resolving the session.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  if (isLoading) {
    return <div className="page-status">Checking your session…</div>;
  }

  if (!isAuthenticated) {
    loginWithRedirect();
    return <div className="page-status">Redirecting to login…</div>;
  }

  return <>{children}</>;
}
