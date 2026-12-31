import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { useLogout } from "@/features/auth/useLogout";
import SearchBar from "@/features/videos/SearchBar";

export default function Navbar() {
  const { data: user } = useCurrentUser();
  const { mutate: logout, isPending } = useLogout();

  return (
   
    <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-4 py-3">
      <Link to="/" className="text-xl font-bold">
        VideoMate
      </Link>
      <SearchBar />
      <div className="flex items-center gap-3">
        <img
          src={user?.avatar.url}
          alt={user?.fullName}
          className="size-9 rounded-full object-cover"
        />
        
        <span className="hidden text-sm sm:block">{user?.userName}</span>
        <Button variant="outline" onClick={() => logout()} disabled={isPending}>
          {isPending ? "Logging out..." : "Logout"}
        </Button>
      </div>
    </header>
  );
}