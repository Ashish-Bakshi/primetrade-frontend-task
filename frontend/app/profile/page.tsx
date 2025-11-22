"use client";

import ProtectedPage from "../../components/ProtectedPage";
import { useAuth } from "../../context/AuthContext";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "../../lib/api";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => { if (user) reset(user); }, [user]);

  const onSubmit = async (data: any) => {
    await api.patch("/auth/profile", data);
    await refreshUser();
    alert("Profile updated");
  };

  const deleteAccount = async () => {
    if (!confirm("Delete your account?")) return;
    await api.delete("/auth/profile");
    window.location.href = "/";
  };

  return (
    <ProtectedPage>
      <div className="max-w-lg mx-auto">
        <div className="card">
          <h2 className="text-xl font-semibold mb-3">Profile</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <input {...register("name")} className="input" />
            <input {...register("email")} className="input" />
            <input {...register("password")} className="input" type="password" placeholder="New password (optional)" />
            <div className="flex items-center gap-3">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Save</button>
              <button type="button" onClick={deleteAccount} className="text-red-600">Delete account</button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedPage>
  );
}
