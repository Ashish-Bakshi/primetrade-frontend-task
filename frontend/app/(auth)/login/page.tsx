"use client";

import { useForm } from "react-hook-form";
import { useAuth } from "../../../context/AuthContext";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 chars"),
});

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: any) => {
    await login(data.email, data.password);
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
        <p className="muted text-sm mb-4">Sign in to access your dashboard</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <input {...register("email")} placeholder="Email" className="input" />
          {errors.email && <p>{errors.email.message}</p>}
          <input {...register("password")} placeholder="Password" type="password" className="input" />
          {errors.password && <p>{errors.password.message}</p>}
          <button className="w-full bg-gradient-to-br from-indigo-500 to-violet-500 text-white px-4 py-2 rounded-lg">Login</button>
        </form>
      </div>

      <div className="mt-4 text-center muted">Don’t have an account? <a href="/register" className="text-indigo-600">Register</a></div>
    </div>
  );
}
