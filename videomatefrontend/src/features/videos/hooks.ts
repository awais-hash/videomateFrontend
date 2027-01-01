import { useInfiniteQuery, useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {getVideos,getVideoById, Page_Size} from "./api";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { publishVideo } from "./api";

export function useVideos (search: string){

    return useInfiniteQuery({
    queryKey: ["videos", search],
    queryFn: ({pageParam})=>{
        return  getVideos(pageParam, search)
              },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages)=>
        lastPage.length === Page_Size? allPages.length + 1: undefined,
    });

}

export function useVideo(videoId:string){
    return useQuery({
        queryKey:["video", videoId],
        queryFn: () => getVideoById(videoId),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false
    })
}

export function useUpload() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: publishVideo,
    onSuccess: (video) => {
      queryClient.invalidateQueries({ queryKey: ["videos"] });
      toast.success("Video published!");
      navigate(`/watch/${video._id}`);
    },
  });
}