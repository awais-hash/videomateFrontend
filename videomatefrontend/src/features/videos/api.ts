import { api } from "@/lib/axios";
import type { ApiResponse } from "@/types/api";
import type { Video, VideoDetails } from "@/types/video";
import type { UploadValues } from "./schema";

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
 

export async function publishVideo(values: UploadValues) {
  const form = new FormData();
  form.append("title", values.title);
  form.append("description", values.description);
  form.append("videoFile", values.videoFile[0]);
  form.append("thumbnail", values.thumbnail[0]);

  const res = await api.post<ApiResponse<Video>>("/videos/publish", form);
  return res.data.data;
}