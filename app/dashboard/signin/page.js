"use client";

import { FaGoogle } from "react-icons/fa";
import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-600">
      <div className="bg-gray-100 p-6 rounded shadow-md w-96 text-center W-200PX">
        <h1 className="text-xl font-bold mb-4 text-gray-800">SIGNIN WITH RENTSMART</h1>
        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard/profile" })}
          className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded hover:bg-gray-800"
        >
          <FaGoogle /> Sign in with Google
        </button>
      </div>
    </main>
  );
}
