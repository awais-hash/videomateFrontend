import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { uploadSchema, type UploadValues } from "@/features/videos/schema";
import { useUpload } from "@/features/videos/hooks";
import { getErrorMessage } from "@/lib/axios";

export default function UploadPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<UploadValues>({
    resolver: zodResolver(uploadSchema),
  });
  const { mutate, isPending, error } = useUpload();

  return (
    <form onSubmit={handleSubmit((values) => mutate(values))} className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">Upload video</h1>

      <div className="space-y-1">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} />
        <p className="text-sm text-red-600">{errors.title?.message}</p>
      </div>

      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" {...register("description")} />
        <p className="text-sm text-red-600">{errors.description?.message}</p>
      </div>

      <div className="space-y-1">
        <Label htmlFor="videoFile">Video (MP4 or MOV)</Label>
        <Input id="videoFile" className="block w-full text-xs text-neutral-500 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-900 file:px-1 file:py-1 file:text-xs file:font-medium file:text-white hover:file:bg-neutral-800 cursor-pointer"  type="file" accept="video/mp4,video/quicktime" {...register("videoFile")} />
        <p className="text-sm text-red-600">{errors.videoFile?.message}</p>
      </div>

      <div className="space-y-1">
        <Label htmlFor="thumbnail">Thumbnail</Label>
        <Input id="thumbnail" className="block w-full text-xs text-neutral-500 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-900 file:px-1 file:py-1 file:text-xs file:font-medium file:text-white hover:file:bg-neutral-800 cursor-pointer" type="file" accept="image/*" {...register("thumbnail")} />
        <p className="text-sm text-red-600">{errors.thumbnail?.message}</p>
      </div>

      {isPending && <p className="text-sm text-gray-600">Uploading and processing...</p>}

      {error && <p className="text-sm text-red-600">{getErrorMessage(error)}</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Publishing..." : "Publish"}
      </Button>
    </form>
  );
}