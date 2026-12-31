import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginValues } from "@/features/auth/schema";
import { useLogin } from "@/features/auth/useLogin";
import { getErrorMessage } from "@/lib/axios";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const { mutate, isPending, error } = useLogin();

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={handleSubmit((values) => mutate(values))}
        className="w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-bold">Login</h1>

        <div className="space-y-1">
          <Label htmlFor="identifier">Email or Username</Label>
          <Input id="identifier" {...register("identifier")} />
          {errors.identifier && (
            <p className="text-sm text-red-600">{errors.identifier.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className="text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        {error && <p className="text-sm text-red-600">{getErrorMessage(error)}</p>}

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Logging in..." : "Login"}
        </Button>
         <p className="text-sm">
          No account? <Link to="/register" className="underline">Create Account</Link>
        </p>
      </form>
    </main>
  );
}