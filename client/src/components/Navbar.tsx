"use client";

import Link from "next/link";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { logoutUser } from "@/redux/slices/authSlice";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null; 

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-xl font-semibold text-blue-600">
          Social App
        </Link>
        {user && <span>Hi, {user.username}</span>}
      </div>

      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <Link href="/chat" className="text-blue-600 hover:underline">
              Chat
            </Link>
            <button
              onClick={() => dispatch(logoutUser())}
              className="text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <Link href="/signin" className="text-blue-600 hover:underline">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
