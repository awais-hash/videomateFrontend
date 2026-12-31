import { Navigate, Outlet } from "react-router";
import { useCurrentUser } from "@/features/auth/useCurrentUser";

export default function GuestRoute() {
  const { data: user, isPending } = useCurrentUser();

  if (isPending) return <p className="p-6">Loading...</p>;
  if (user) return <Navigate to="/" replace />;

  return <Outlet />;
}