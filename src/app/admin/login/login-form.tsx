"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";
import { btnPrimary, input, label } from "../ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, null);
  return (
    <form action={action} className="mt-8 space-y-5">
      <div>
        <label htmlFor="username" className={label}>
          Username
        </label>
        <input id="username" name="username" autoComplete="username" required autoFocus className={input} />
      </div>
      <div>
        <label htmlFor="password" className={label}>
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={input} />
      </div>
      {state && !state.ok ? (
        <p role="alert" className="rounded-[6px] bg-brick/10 px-3.5 py-2.5 text-[14px] text-brick">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
