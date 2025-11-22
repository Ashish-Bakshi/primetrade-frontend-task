"use client";

import { useEffect, useState } from "react";
import api from "../lib/api";

export default function NoteList() {
  const [notes, setNotes] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/notes", { params: { q } });
      setNotes(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [q]);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search notes..."
          className="input mr-2"
        />
        <button onClick={load} className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-600">Search</button>
      </div>

      {loading ? <div>Loading…</div> : (
        <div className="grid gap-3">
          {notes.length === 0 && <div className="text-sm muted">No notes yet.</div>}
          {notes.map(n => (
            <article key={n._id} className="p-3 rounded-lg border border-white/30 bg-white/80 hover:shadow-md transition">
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-800 truncate">{n.title}</h4>
                  <p className="text-sm muted mt-1 line-clamp-3">{n.content}</p>
                </div>

                <div className="flex-shrink-0 flex flex-col items-end gap-2">
                  <button className="text-sm text-indigo-600" onClick={async ()=>{
                    const title = prompt("New title", n.title);
                    if (!title) return;
                    await api.put(`/notes/${n._id}`, { title });
                    load();
                  }}>Edit</button>
                  <button className="text-sm text-red-600" onClick={async ()=>{
                    if (!confirm("Delete note?")) return;
                    await api.delete(`/notes/${n._id}`);
                    load();
                  }}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
