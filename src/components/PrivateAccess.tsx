/**
 * Site access gate — currently OPEN (public).
 * To lock the site again, restore the closed-screen UI.
 */
export default function PrivateAccess({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
