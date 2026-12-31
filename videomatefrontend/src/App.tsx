import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";

export default function App() {
  // async: server ke jawab ka intezar karna hai
 const checkHealth = async () => {
  try {
    const res = await api.get("/health");
    console.log( "Health",res.status, res.data);
  } catch (err) {
    console.error(getErrorMessage(err));
  }
};
const consoledata = ()=>{
  console.log("viafailf")
}

  return (
    <main className="flex min-h-screen items-center justify-center">
      <Button onClick={checkHealth}>VideoMate</Button>
    </main>
  );
}