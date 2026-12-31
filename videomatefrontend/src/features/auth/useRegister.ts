import { toast } from "sonner";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { registerUser } from "./api";


export const useRegister= ()=>{
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: registerUser,
        onSuccess: (user)=>{
            queryClient.setQueryData(["currentUser"], user)
            toast.success("Account Created"),
            navigate("/")
        }
    })

}