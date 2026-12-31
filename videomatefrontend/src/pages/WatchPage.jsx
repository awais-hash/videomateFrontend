import { useParams } from "react-router";
import { useVideo } from "@/features/videos/hooks";
import { getErrorMessage } from "@/lib/axios";
import { formatDate } from "@/lib/format";

const WatchPage = () => {
  
  const { data: video, isPending, error } = useVideo(videoId);

  return (
    <div>
      
    </div>
  )
}

export default WatchPage
