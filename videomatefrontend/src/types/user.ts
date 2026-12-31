export interface CloudinaryAsset {
  url: string;
  public_id: string;
}

export interface User {
  _id: string;
  userName: string;
  email: string;
  fullName: string;
  avatar: CloudinaryAsset;
  coverImage?: CloudinaryAsset;
  watchHistory: string[];
  createdAt: string;
  updatedAt: string;
}

