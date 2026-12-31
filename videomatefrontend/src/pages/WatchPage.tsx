import { useParams } from "react-router";
import { useVideo } from "@/features/videos/hooks";
import { getErrorMessage } from "@/lib/axios";
import { formatDate } from "@/lib/format";

const WatchPage = () => {
  const {videoId = ""}= useParams();
  const { data: video, isPending, error } = useVideo(videoId);
  if (isPending) return <p>Loading...</p>;
  if (!video) return <p className="text-red-600">{getErrorMessage(error)}</p>;
  return (
  <article className="mx-auto max-w-4xl space-y-3">
    <video
    key={video._id}
    src={video.videoFile}
    poster={video.thumbnail}
    controls
    className="aspect-video w-full rounded-lg bg-black"
      ></video>
     <h1 className="text-xl font-bold">{video.title}</h1>
     <p className="text-sm text-gray-600">{video.views}  {formatDate(video.createdAt)} · {video.likesCount} likes </p>
           <div className="flex items-center gap-3">
        <img
          src={video.owner.avatar.url}
          alt={video.owner.fullName}
          className="size-10 rounded-full object-cover"
        />
        <p className="font-medium">{video.owner.fullName}</p>
      </div>

      <p className="whitespace-pre-line">{video.description}</p>
  </article>
  )
}

export default WatchPage
