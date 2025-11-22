"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "../../../lib/api";
import ProtectedPage from "../../../components/ProtectedPage";

export default function SingleNotePage() {
  const { id } = useParams();
  const router = useRouter();

  const [note, setNote] = useState<any>(null);
  const [title, setTitle] = useState("");

  const load = async () => {
    try {
      const res = await api.get(`/notes/${id}`);
      setNote(res.data);
      setTitle(res.data.title);
    } catch {
      alert("Note not found");
      router.push("/dashboard");
    }
  };

  const update = async () => {
    await api.put(`/notes/${id}`, { title });
    await load();
    alert("Updated");
  };

  const remove = async () => {
    if (!confirm("Delete note?")) return;
    await api.delete(`/notes/${id}`);
    router.push("/dashboard");
  };

  useEffect(() => {
    load();
  }, []);

  if (!note) return <div>Loading...</div>;

  return (
    <ProtectedPage>
      <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-xl font-semibold mb-4">Edit Note</h1>

        <input
          className="input mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={update} className="bg-blue-600 text-white px-4 py-2 rounded mr-3">
          Save
        </button>
        <button onClick={remove} className="bg-red-600 text-white px-4 py-2 rounded">
          Delete
        </button>
      </div>
    </ProtectedPage>
  );
}
