import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {ComponentProps} from "react"
import { registerSchema, type RegisterValues  } from "@/features/auth/schema";
import { useRegister } from "@/features/auth/useRegister"
import { Link } from "react-router-dom";
import { getErrorMessage } from "@/lib/axios";


type FieldProps = ComponentProps<typeof Input> & {label: string, error? :string}

const Field = ({label, error, ...props}: FieldProps)=>{
 
  return (
    <div className="space-y-1">
      <Label htmlFor={props.name}> {label}</Label>
      <Input id={props.name} {...props} />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )

}





const RegisterUser = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
} = useForm<RegisterValues>({resolver: zodResolver(registerSchema)})
  const {error, isPending, mutate} = useRegister();
  return (
   <main className="flex min-h-screen items-center justify-center p-4">
      <form className="w-full max-w-sm space-y-3" onSubmit={handleSubmit((values)=> mutate(values))}>
        <h1 className="font-bold text-center">Create Account</h1>
       <Field label="Full name" error={errors.fullName?.message} {...register("fullName")} />
        <Field label="Username" error={errors.userName?.message} {...register("userName")} />
        <Field label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Field label="Password" type="password" error={errors.password?.message} {...register("password")} />
        <Field label="Avatar" className="block w-full text-xs text-neutral-500 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-900 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-neutral-800 cursor-pointer" type="file" accept="image/*" error={errors.avatar?.message} {...register("avatar")} />
        <Field className="block w-full text-xs text-neutral-500 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-900 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-neutral-800 cursor-pointer" label="Cover image (optional)" type="file" accept="image/*" error={errors.coverImage?.message} {...register("coverImage")} />
         {error && <p className="text-sm text-red-600">{getErrorMessage(error)}</p>}
         <Button className="w-full" disabled={isPending} type="submit"> 
          {isPending? "Creating": "Create Account"}
         </Button>
         <p className="text-sm">
          Already have an account? <Link to="/login" className="underline">Login</Link>
        </p>
      </form>
   </main>
  )
}

export default RegisterUser
