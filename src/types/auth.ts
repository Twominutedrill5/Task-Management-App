/**
 * TypeScript types describing the shape of Auth0 user data as consumed
 * by this application. Auth0's own `User` type (from @auth0/auth0-react)
 * is intentionally loose (lots of `any`/optional fields) because the
 * ID token payload varies per tenant configuration, so we narrow it
 * down to the fields this app actually relies on.
 */
export interface AppUser {
  sub: string; // stable unique user id, used as Task.ownerId
  name?: string;
  nickname?: string;
  email?: string;
  email_verified?: boolean;
  picture?: string;
}

/**
 * Narrows the loosely-typed object Auth0's `useAuth0().user` returns
 * into our stricter `AppUser` shape. Returns null if the required
 * `sub` field is missing, which should only happen while not authenticated.
 */
export function toAppUser(user: Record<string, unknown> | undefined): AppUser | null {
  if (!user || typeof user.sub !== 'string') {
    return null;
  }

  return {
    sub: user.sub,
    name: typeof user.name === 'string' ? user.name : undefined,
    nickname: typeof user.nickname === 'string' ? user.nickname : undefined,
    email: typeof user.email === 'string' ? user.email : undefined,
    email_verified: typeof user.email_verified === 'boolean' ? user.email_verified : undefined,
    picture: typeof user.picture === 'string' ? user.picture : undefined,
  };
}
