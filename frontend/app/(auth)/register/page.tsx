"use client";

import { useForm } from "react-hook-form";
import { useAuth } from "../../../context/AuthContext";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name too short"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 chars"),
});


export default function RegisterPage() {
  const { registerUser } = useAuth();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: any) => {
    await registerUser(data.name, data.email, data.password);
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h2 className="text-2xl font-semibold mb-2">Create account</h2>
        <p className="muted text-sm mb-4">Start using the app in seconds</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <input {...register("name")} placeholder="Full name" className="input" />
          {errors.name && <p>{errors.name.message}</p>}
          <input {...register("email")} placeholder="Email" className="input" />
          {errors.email && <p>{errors.email.message}</p>}
          <input {...register("password")} placeholder="Password" type="password" className="input" />
          {errors.password && <p>{errors.password.message}</p>}
          <button className="w-full bg-gradient-to-br from-indigo-500 to-violet-500 text-white px-4 py-2 rounded-lg">Register</button>
        </form>
      </div>

      <div className="mt-4 text-center muted">Already have an account? <a href="/login" className="text-indigo-600">Login</a></div>
    </div>
  );
}
