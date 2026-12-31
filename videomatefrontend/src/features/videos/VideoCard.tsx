import { Link } from "react-router";
import { formatDate, formatDuration } from "@/lib/format";
import type { Video } from "@/types/video";

export default function VideoCard({ video }: { video: Video }) {
  return (
    <Link to={`/watch/${video._id}`} className="space-y-2">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy" 
          className="size-full object-cover"
        />
        <span className="absolute right-1 bottom-1 rounded bg-black/80 px-1 text-xs text-white">
          {formatDuration(video.duration)}
        </span>
      </div>

      
      <h2 className="line-clamp-2 font-semibold">{video.title}</h2>
      <p className="text-sm text-gray-600">
        {video.owner?.fullName} · {video.views} views · {formatDate(video.createdAt)}
      </p>
    </Link>
  );
}