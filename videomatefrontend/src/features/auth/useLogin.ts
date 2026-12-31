import { useMutation,useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { login } from "./api";
import { toast } from "sonner";



export function useLogin(){
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: login,
        onSuccess: (user)=>{
            if (import.meta.env.DEV) console.log("Login successful:", user.userName);
            queryClient.setQueryData(["currentUser"],user);
            toast.success(`Welcome back, ${user.fullName}!`);
            navigate("/")
        }
    })
}

