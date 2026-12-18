// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const PRODUCT = "note-pad";
const SCREEN = "Sign up";
const TAKEN_EMAIL = "mira.hallan@example.com";
const MIN_PASSWORD = 8;
const tint = (pct) => `color-mix(in srgb, ${brand.primaryColor} ${pct}%, ${brand.backgroundColor})`;

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const [done, setDone] = React.useState(false);

  const field = {
    borderRadius: 6,
    border: `1px solid ${brand.neutralColor}`,
    backgroundColor: tint(8),
    color: brand.primaryColor,
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      next.email = "enter an email address like name@example.com.";
    } else if (trimmed.toLowerCase() === TAKEN_EMAIL) {
      next.email = "this email cannot be used. try signing in, or use a different address.";
    }
    if (password.length < MIN_PASSWORD) {
      next.password = `use at least ${MIN_PASSWORD} characters. you have ${password.length}.`;
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setDone(true);
      navigate("notes");
    }
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row" style={{ color: brand.primaryColor, fontFamily: brand.fontBody, backgroundColor: brand.backgroundColor }}>
      <style>{`
        .at-focus:focus-visible { outline: 2px solid ${brand.primaryColor}; outline-offset: 2px; }
        .at-press { transition: transform 120ms ease, opacity 120ms ease, background-color 120ms ease; }
        .at-press:hover { opacity: 0.9; }
        .at-press:active { transform: translateY(1px); }
        .at-rise { animation: at-rise 240ms ease-out both; }
        @keyframes at-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .at-press, .at-rise { transition: none; animation: none; }
        }
      `}</style>

      <aside className="flex flex-col gap-6 p-6 md:w-64 md:shrink-0 md:gap-8 md:p-8" style={{ backgroundColor: tint(10) }}>
        <p className="text-xl italic" style={{ fontFamily: brand.fontHeading }}>{PRODUCT}</p>
        <nav aria-label="Account">
          <ul className="flex gap-2 md:flex-col">
            <li>
              <span
                aria-current="page"
                className="flex h-12 items-center gap-2 px-4 text-sm font-semibold"
                style={{ borderRadius: 6, backgroundColor: tint(16), color: brand.primaryColor }}
              >
                <Icons.User className="h-4 w-4" aria-hidden="true" />
                Sign up
              </span>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate("sign-in")}
                className="at-focus at-press flex h-12 w-full items-center gap-2 px-4 text-left text-sm"
                style={{ borderRadius: 6, backgroundColor: "transparent", color: brand.primaryColor }}
              >
                <Icons.ChevronRight className="h-4 w-4" aria-hidden="true" />
                Sign in
              </button>
            </li>
          </ul>
        </nav>
        <p className="hidden text-sm md:mt-auto md:block" style={{ color: brand.primaryColor }}>
          a quiet place for your own notes. free to use, no payment details asked.
        </p>
      </aside>

      <div className="flex flex-1 items-start justify-center px-6 py-8 md:items-center md:py-16">
        <main className="w-full max-w-md p-6 md:p-8" style={{ backgroundColor: tint(6), borderRadius: 6 }}>
          <h1 className="text-3xl italic" style={{ fontFamily: brand.fontHeading }}>Create your account</h1>
          <p className="mt-2 text-sm lowercase">an email and a password are all it takes to start your notes.</p>

          <div
            className="mt-6 flex gap-2 p-4 text-sm"
            style={{ borderRadius: 6, backgroundColor: tint(10) }}
            role="note"
            aria-label="Notice about sensitive data"
          >
            <Icons.AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              this app is for personal notes. please do not store sensitive utility or customer data in it, such as meter, billing or grid information.
            </p>
          </div>

          {done ? (
            <div role="status" className="at-rise mt-8">
              <p className="flex items-center gap-2 text-xl italic" style={{ fontFamily: brand.fontHeading }}>
                <Icons.CheckCircle className="h-5 w-5" aria-hidden="true" />
                Your account is ready.
              </p>
              <p className="mt-2 text-sm">you are signed in. taking you to your empty notes list.</p>
              <button
                type="button"
                onClick={() => navigate("notes")}
                className="at-focus at-press mt-4 h-12 px-6 text-sm font-semibold"
                style={{ borderRadius: 6, backgroundColor: "transparent", color: brand.primaryColor, border: `1px solid ${brand.primaryColor}` }}
              >
                Open my notes
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-6 text-left" onSubmit={submit} noValidate>
              <div className="space-y-2">
                <label htmlFor="at-email" className="block text-sm lowercase">email</label>
                <input
                  id="at-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "at-email-error" : undefined}
                  className="at-focus h-12 w-full px-4 text-base"
                  style={field}
                />
                {errors.email && (
                  <p id="at-email-error" className="at-rise flex gap-2 text-sm">
                    <Icons.AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="at-password" className="block text-sm lowercase">password</label>
                <p id="at-password-help" className="text-sm">at least {MIN_PASSWORD} characters.</p>
                <input
                  id="at-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={errors.password ? "true" : "false"}
                  aria-describedby={errors.password ? "at-password-help at-password-error" : "at-password-help"}
                  className="at-focus h-12 w-full px-4 text-base"
                  style={field}
                />
                {errors.password && (
                  <p id="at-password-error" className="at-rise flex gap-2 text-sm">
                    <Icons.AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="at-focus at-press h-12 w-full px-6 text-base font-semibold"
                style={{ borderRadius: 6, border: 0, backgroundColor: brand.accentColor, color: brand.primaryColor }}
              >
                Create account
              </button>
            </form>
          )}

          <p className="mt-8 text-sm lowercase">
            already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("sign-in")}
              className="at-focus italic underline underline-offset-4"
              style={{ color: brand.primaryColor, fontFamily: brand.fontHeading, borderRadius: 6 }}
            >
              sign in instead
            </button>
          </p>
        </main>
      </div>
    </div>
  );
}
