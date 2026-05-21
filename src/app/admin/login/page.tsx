"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { loginAdmin } from "@/app/admin/actions";

const initialState = { ok: false, message: "" };

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAdmin, initialState);

  return (
    <main className="grid min-h-screen place-items-center bg-[#0a0a0a] px-4">
      <form
        action={formAction}
        className="glass-panel w-full max-w-md rounded-[8px] p-7"
      >
        <div className="grid h-12 w-12 place-items-center rounded-[6px] bg-gold/15 text-light-gold">
          <Lock size={22} />
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-white">
          Aura Admin
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Enter the admin password configured in your server environment.
        </p>
        <label className="mt-7 block space-y-2 text-sm text-white/78">
          Password
          <input
            name="password"
            type="password"
            required
            className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none focus:border-gold/50"
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="mt-5 h-12 w-full rounded-[6px] bg-gold text-sm font-semibold text-black transition hover:bg-light-gold disabled:opacity-60"
        >
          {pending ? "Opening..." : "Open Dashboard"}
        </button>
        {state.message ? (
          <p className="mt-4 text-sm text-red-300" role="status">
            {state.message}
          </p>
        ) : null}
        <Link
          href="/"
          className="mt-5 block text-center text-sm text-muted transition hover:text-light-gold"
        >
          Back to website
        </Link>
      </form>
    </main>
  );
}
