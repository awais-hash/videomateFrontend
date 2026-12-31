import { useSearchParams } from "react-router"; // yeah kyaa kaam kry ga 
import { Button } from "@/components/ui/button";
import { useVideos } from "@/features/videos/hooks";
import VideoCard from "@/features/videos/VideoCard";
import { getErrorMessage } from "@/lib/axios";

export default function HomePage() {
  const [params] = useSearchParams(); // 
  const search = params.get("search") ?? "";  // yeah kyaho rha ha 

  const { data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } =
    useVideos(search);

  if (isPending) return <p>Loading...</p>;
  if (isError && !data) {
    return (
      <div className="space-y-3">
        <p className="text-red-600">{getErrorMessage(error)}</p>
        <Button onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Retrying..." : "Retry"}
        </Button>
      </div>
    );
  }

  const videos = data.pages.flat() ?? [];

  return (
    <div className="space-y-6">
      {isError && (
        <div className="flex items-center justify-between rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          <span>Could not refresh videos: {getErrorMessage(error)}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Retrying..." : "Retry"}
          </Button>
        </div>
      )}
     {videos.length === 0 ? (
        <p>No videos found</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}

      {hasNextPage && (
        <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </Button>
      )}
    </div>
  );
}