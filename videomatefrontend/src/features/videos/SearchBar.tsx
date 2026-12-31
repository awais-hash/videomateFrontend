import type { SubmitEvent} from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
const SearchBar = () => {
    const navigate = useNavigate()
    const [params] = useSearchParams()
    const search = params.get("search") ?? ""
    const handleSubmit = (e:SubmitEvent<HTMLFormElement>)=>{

        e.preventDefault();
        const raw = new FormData(e.currentTarget).get("search");
const value = typeof raw === "string" ? raw.trim() : "";
navigate(value ? `/?search=${encodeURIComponent(value)}` : "/");
    }

  return (
   <form onSubmit={handleSubmit} className="flex max-w-md flex-1 gap-2">
    <Input key={search} name="search" defaultValue={search} placeholder="Search Videos" />
<Button type="submit" size="icon" aria-label="Search videos">
    <Search className="h-4 w-4" />
  </Button>
   </form>
  )
}

export default SearchBar

// import type { FormEvent } from "react";
// import { useNavigate, useSearchParams } from "react-router";
// import { Input } from "@/components/ui/input";

// export default function SearchBar() {
//   const navigate = useNavigate();
//   const [params] = useSearchParams();
//   const search = params.get("search") ?? "";

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault(); // page reload roko
//     const value = String(new FormData(e.currentTarget).get("search")).trim();
//     // encodeURIComponent: space aur & ko URL ke qabil banata hai
//     navigate(value ? `/?search=${encodeURIComponent(value)}` : "/");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="mx-3 max-w-md flex-1">
//       {/* key badle to box ki value bhi taza ho */}
//       <Input key={search} name="search" defaultValue={search} placeholder="Search videos" />
//     </form>
//   );
// }