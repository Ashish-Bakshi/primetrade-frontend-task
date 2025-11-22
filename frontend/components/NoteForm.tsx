"use client";

import { useForm } from "react-hook-form";
import api from "../lib/api";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const noteSchema = z.object({
  title: z.string().min(1, "Title required"),
  content: z.string().min(1, "Content required"),
});


export default function NoteForm({ onCreated }: { onCreated?: () => void }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(noteSchema),
  });

  const onSubmit = async (data: any) => {
    await api.post("/notes", data);
    reset();
    onCreated?.();
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Create a Note</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("title")} placeholder="Title" className="input" />
        {errors.title && <p>{errors.title.message}</p>}
        <textarea {...register("content")} placeholder="Write something..." className="input h-28 resize-none" />
        {errors.content && <p>{errors.content.message}</p>}
        <div className="flex items-center justify-between">
          <div className="text-sm muted">Keep it short — this is a demo.</div>
          <button type="submit" className="inline-flex items-center gap-2 bg-gradient-to-br from-indigo-500 to-violet-500 text-white px-4 py-2 rounded-lg shadow hover:scale-[1.01] transition">
            Create
          </button>
        </div>
      </form>
    </div>
  );
}
