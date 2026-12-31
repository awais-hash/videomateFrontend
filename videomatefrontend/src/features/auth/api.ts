import { api } from "@/lib/axios";
import type { ApiResponse } from "@/types/api";
import type {User} from '@/types/user';
import type { LoginValues, RegisterValues } from "./schema";
import axios from "axios";




export async function login ({identifier, password}:LoginValues){
 
 const body = identifier.includes("@")
 ?{email : identifier, password}
 : {userName: identifier, password};
 const res = await api.post<ApiResponse<{user:User}>>("users/login", body);
 return res.data.data.user
}

// export async function getCurrentUser() {
//   try {
//     const response = await api.get<ApiResponse<User | { user: User }>>("/users/current-user");
//     const payload = response.data?.data;
//     if (!payload) return null;
//     return "user" in payload ? payload.user : payload;
//   } catch (err: any) {
//     if (err?.response?.status === 401) return null;
//     throw err;
//   }
// }

export async function getCurrentUser() {
  try {
    const res = await api.get<ApiResponse<User>>("/users/current-user");
    return res.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
}

export async function logout() {
  await api.post("/users/logout");
}


export async function registerUser(values: RegisterValues) {
  const form = new FormData(); 
  form.append("fullName", values.fullName);
  form.append("userName", values.userName);
  form.append("email", values.email);
  form.append("password", values.password);
  form.append("avatar", values.avatar[0]); 

  if (values.coverImage?.[0]) {
    form.append("coverImage", values.coverImage[0]);
  }

  const res = await api.post<ApiResponse<{ user: User }>>("/users/register", form);
  return res.data.data.user;
}

