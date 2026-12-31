import { api } from "@/lib/axios";
import type { ApiResponse } from "@/types/api";
import type { Video, VideoDetails } from "@/types/video";

export const Page_Size = 10;

export async function getVideos(page: number, search: string) {

    const res = await api.get<ApiResponse<Video[]>>("/videos", {
        params: {page, limit: Page_Size, query:search || undefined}
    })
    return res.data.data;
    
}

export async function getVideoById (videoId: string){
    const res = await api.get<ApiResponse<VideoDetails>>(`/videos/${videoId}`)
    return res.data.data
    

}
