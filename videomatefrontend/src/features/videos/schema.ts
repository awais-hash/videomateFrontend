import { z } from "zod";

const MB = 1024 * 1024;

const file = (types: string[], maxMB: number, message: string) =>
  z
    .custom<FileList>()
    .refine((f) => f?.length === 1, message) 
    .refine((f) => !f?.[0] || types.includes(f[0].type), "File type not supported")
    .refine((f) => !f?.[0] || f[0].size <= maxMB * MB, `Max size is ${maxMB} MB`);

export const uploadSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(100),
  description: z.string().trim().min(1, "Description is required").max(5000),
  videoFile: file(["video/mp4", "video/quicktime"], 50, "Video is required"),
  thumbnail: file(["image/jpeg", "image/png", "image/webp"], 2, "Thumbnail is required"),
});

export type UploadValues = z.infer<typeof uploadSchema>;