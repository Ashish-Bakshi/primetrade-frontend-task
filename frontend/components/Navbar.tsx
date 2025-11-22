"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="nav-glass px-4 py-3 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-white font-bold shadow">PT</span>
              <div className="hidden sm:block">
                <div className="font-semibold text-slate-800">Primetrade Task</div>
                <div className="text-xs muted">Frontend · Backend demo</div>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard"><div className="text-sm font-medium">Dashboard</div></Link>
            <Link href="/notes"><div className="text-sm font-medium">Notes</div></Link>
            {user ? (
              <>
                <Link href="/profile"><div className="text-sm">Profile</div></Link>
                <button onClick={logout} className="ml-3 px-3 py-1 rounded-md text-sm bg-red-50 text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login"><div className="px-3 py-1 rounded-md text-sm bg-indigo-600 text-white">Login</div></Link>
                <Link href="/register"><div className="px-3 py-1 rounded-md text-sm border">Register</div></Link>
              </>
            )}
          </nav>

          {/* mobile */}
          <div className="md:hidden">
            <button onClick={() => setOpen(v=>!v)} aria-label="Toggle menu" className="p-2 rounded-md bg-white/60 shadow">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-3 px-4 pb-3 fade-up">
            <div className="flex flex-col gap-2">
              <Link href="/dashboard"><div onClick={()=>setOpen(false)} className="block py-2">Dashboard</div></Link>
              <Link href="/notes"><div onClick={()=>setOpen(false)} className="block py-2">Notes</div></Link>
              {user ? (
                <>
                  <Link href="/profile"><div onClick={()=>setOpen(false)} className="block py-2">Profile</div></Link>
                  <button onClick={() => { logout(); setOpen(false); }} className="text-left py-2 text-red-600">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/login"><div onClick={()=>setOpen(false)} className="block py-2">Login</div></Link>
                  <Link href="/register"><div onClick={()=>setOpen(false)} className="block py-2">Register</div></Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

