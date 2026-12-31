import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {getVideos,getVideoById, Page_Size} from "./api";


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
