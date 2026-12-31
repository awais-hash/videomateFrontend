import type {User} from './user'


export type VideoOwner = Pick <User, "_id" | "userName" | "fullName"| "avatar">

export interface Video  {
  _id: string;
  title: string;
  description: string;
  videoFile: string; 
  thumbnail: string; 
  duration: number; 
  views: number;
  isPublished: boolean;
  owner: VideoOwner;
  createdAt: string;
  updatedAt: string;
}

export interface VideoDetails extends Video {
  likesCount : number;
  commentsCount : number;
  isLiked : boolean;

}