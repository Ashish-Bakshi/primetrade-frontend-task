"use client";

import ProtectedPage from "../../components/ProtectedPage";
import NoteList from "../../components/NoteList";

export default function NotesPage() {
  return (
    <ProtectedPage>
      <div className="max-w-4xl mx-auto fade-up">
        <h1 className="text-2xl font-bold mb-4">All Notes</h1>
        <NoteList />
      </div>
    </ProtectedPage>
  );
}
