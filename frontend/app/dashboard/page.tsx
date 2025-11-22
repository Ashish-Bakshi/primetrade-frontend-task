"use client";

import ProtectedPage from "../../components/ProtectedPage";
import NoteForm from "../../components/NoteForm";
import NoteList from "../../components/NoteList";
import { useAuth } from "../../context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <ProtectedPage>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <div className="text-sm muted">Signed in as <strong>{user?.name}</strong></div>
          </div>

          <NoteList />
        </div>

        <aside>
          <div className="card">
            <h3 className="font-semibold mb-2">Create Note</h3>
            <NoteForm />
          </div>

          <div className="card mt-4">
            <h4 className="font-semibold mb-2">Quick actions</h4>
            <div className="flex flex-col gap-2">
              <a href="/profile" className="py-2 px-3 rounded-md bg-indigo-50 text-indigo-600 text-sm text-center">Edit Profile</a>
              <a href="/notes" className="py-2 px-3 rounded-md border text-sm text-center">All Notes</a>
            </div>
          </div>
        </aside>
      </div>
    </ProtectedPage>
  );
}
