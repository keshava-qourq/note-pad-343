// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Input, Label, Avatar } = UI;

const ACCOUNT = {
  email: "mira.okonkwo@example.com",
  memberSince: "9 October 2026",
  signedInAt: "Today, 08:42",
  browser: "Firefox on a laptop",
  noteCount: 14,
};

export default function Screen() {
  const navigate = useNavigate();
  const [view, setView] = React.useState("account"); // account | signedOut | deleted
  const [confirming, setConfirming] = React.useState(false);
  const [typed, setTyped] = React.useState("");
  const [busy, setBusy] = React.useState(null); // null | signout | delete
  const [error, setError] = React.useState("");
  const [online, setOnline] = React.useState(typeof navigator === "undefined" ? true : navigator.onLine !== false);
  const timer = React.useRef(null);
  const inputRef = React.useRef(null);
  const openBtnRef = React.useRef(null);
  const headingRef = React.useRef(null);

  React.useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      clearTimeout(timer.current);
    };
  }, []);

  React.useEffect(() => {
    if (confirming && inputRef.current) inputRef.current.focus();
  }, [confirming]);

  React.useEffect(() => {
    if (view !== "account" && headingRef.current) headingRef.current.focus();
  }, [view]);

  const ink = `color-mix(in srgb, ${brand.neutralColor} 55%, black)`;
  const muted = brand.neutralColor;
  const tint = `color-mix(in srgb, ${brand.primaryColor} 8%, ${brand.backgroundColor})`;
  const hair = `color-mix(in srgb, ${brand.neutralColor} 22%, transparent)`;
  const shadow = `0 8px 24px -12px color-mix(in srgb, ${brand.primaryColor} 35%, transparent)`;
  const headingStyle = { fontFamily: brand.fontHeading, fontStyle: "italic", color: ink };

  const matches = typed.trim().toLowerCase() === ACCOUNT.email;

  const run = (kind) => {
    setError("");
    if (!online) {
      setError(
        kind === "signout"
          ? "you need a connection to sign out. your session is still open, so try again when you're back online."
          : "you need a connection to delete your account. nothing was deleted, and what you typed is still here."
      );
      return;
    }
    setBusy(kind);
    timer.current = setTimeout(() => {
      setBusy(null);
      setConfirming(false);
      setTyped("");
      setView(kind === "signout" ? "signedOut" : "deleted");
    }, 900);
  };

  const cancelDelete = () => {
    setConfirming(false);
    setTyped("");
    setError("");
    setTimeout(() => openBtnRef.current && openBtnRef.current.focus(), 0);
  };

  const filledBtn = {
    backgroundColor: brand.accentColor,
    color: ink,
    borderRadius: brand.radius,
    fontFamily: brand.fontBody,
  };
  const outlineBtn = {
    backgroundColor: "transparent",
    color: ink,
    borderRadius: brand.radius,
    border: `1px solid ${ink}`,
    fontFamily: brand.fontBody,
  };
  const ghostBtn = {
    backgroundColor: "transparent",
    color: ink,
    borderRadius: brand.radius,
    fontFamily: brand.fontBody,
  };
  const btn = "inline-flex min-h-[48px] items-center justify-center gap-2 px-6 text-base font-semibold transition-opacity duration-150 active:opacity-80 disabled:cursor-not-allowed disabled:opacity-50";

  const styles = (
    <style>{`
      .acct button:focus-visible, .acct input:focus-visible { outline: 2px solid ${brand.primaryColor}; outline-offset: 2px; }
      .acct .rise { animation: acct-rise 240ms ease-out both; }
      .acct .spin { animation: acct-spin 800ms linear infinite; }
      .acct .hoverable:hover:not(:disabled) { background-color: ${tint}; }
      @keyframes acct-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
      @keyframes acct-spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) { .acct .rise, .acct .spin { animation: none; } }
    `}</style>
  );

  const Spinner = () => (
    <span
      aria-hidden="true"
      className="spin inline-block h-4 w-4 rounded-full"
      style={{ border: `2px solid ${ink}`, borderTopColor: "transparent" }}
    />
  );

  if (view !== "account") {
    const deleted = view === "deleted";
    return (
      <div className="acct mx-auto w-full max-w-2xl px-4 py-12 sm:px-8 sm:py-16" style={{ fontFamily: brand.fontBody, color: muted }}>
        {styles}
        <section
          className="rise p-8 sm:p-12"
          style={{ backgroundColor: tint, borderRadius: brand.radius, boxShadow: shadow }}
          aria-labelledby="done-title"
        >
          <span className="mb-4 block" style={{ color: brand.primaryColor }}>
            <Icons.CheckCircle aria-hidden="true" className="h-8 w-8" />
          </span>
          <h1
            id="done-title"
            ref={headingRef}
            tabIndex={-1}
            className="text-3xl font-bold sm:text-4xl"
            style={{ ...headingStyle, outline: "none" }}
          >
            {deleted ? "your account is deleted" : "you're signed out"}
          </h1>
          <p className="mt-4 text-base leading-relaxed" style={{ maxWidth: "60ch" }}>
            {deleted
              ? `${ACCOUNT.email} and all ${ACCOUNT.noteCount} of its notes have been permanently removed from the server. this browser's session has ended and can't be used again.`
              : "your session has ended on this browser. your notes are safe and will be here when you sign in again."}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {deleted ? (
              <button type="button" className={btn} style={filledBtn} onClick={() => navigate("sign-up")}>
                Create a new account
              </button>
            ) : (
              <button type="button" className={btn} style={filledBtn} onClick={() => navigate("sign-in")}>
                Sign in again
              </button>
            )}
            {!deleted && (
              <button type="button" className={`${btn} hoverable`} style={ghostBtn} onClick={() => navigate("sign-up")}>
                Create another account
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="acct mx-auto w-full max-w-3xl px-4 py-8 sm:px-8 sm:py-12" style={{ fontFamily: brand.fontBody, color: muted }}>
      {styles}

      <header className="mb-8">
        <button
          type="button"
          className="hoverable -ml-3 mb-4 inline-flex min-h-[44px] items-center gap-2 px-3 text-base font-semibold transition-colors duration-150"
          style={ghostBtn}
          onClick={() => navigate("notes")}
        >
          <Icons.ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to notes
        </button>
        <h1 className="text-3xl font-bold sm:text-4xl" style={headingStyle}>
          account
        </h1>
        <p className="mt-2 text-base">sign out of this browser, or leave notepad for good.</p>
      </header>

      {!online && (
        <div
          role="status"
          className="rise mb-6 flex items-start gap-3 p-4 text-base"
          style={{ backgroundColor: tint, borderRadius: brand.radius, color: ink }}
        >
          <Icons.AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            you're offline. signing out and deleting need a connection, so both are paused until you reconnect.
          </p>
        </div>
      )}

      <section
        aria-labelledby="session-title"
        className="p-6 sm:p-8"
        style={{ backgroundColor: tint, borderRadius: brand.radius, boxShadow: shadow }}
      >
        <div className="flex items-center gap-4">
          <Avatar name="Mira Okonkwo" />
          <div className="min-w-0">
            <h2 id="session-title" className="text-xl font-semibold" style={headingStyle}>
              signed in
            </h2>
            <p className="break-words text-base" style={{ color: ink }}>{ACCOUNT.email}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 text-base sm:grid-cols-3" style={{ fontVariantNumeric: "tabular-nums" }}>
          <div>
            <dt className="text-sm">Signed in</dt>
            <dd className="font-semibold" style={{ color: ink }}>{ACCOUNT.signedInAt}</dd>
          </div>
          <div>
            <dt className="text-sm">This browser</dt>
            <dd className="font-semibold" style={{ color: ink }}>{ACCOUNT.browser}</dd>
          </div>
          <div>
            <dt className="text-sm">Member since</dt>
            <dd className="font-semibold" style={{ color: ink }}>{ACCOUNT.memberSince}</dd>
          </div>
        </dl>

        <p className="mt-6 text-base leading-relaxed" style={{ maxWidth: "60ch" }}>
          if you stay away long enough, your session expires on its own and you'll be asked to sign in again. on a shared or public device, sign out when you're done.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            className={btn}
            style={filledBtn}
            disabled={busy !== null}
            onClick={() => run("signout")}
          >
            {busy === "signout" ? (<><Spinner /> Signing out</>) : (<>Sign out</>)}
          </button>
          <span role="status" className="text-sm">
            {busy === "signout" ? "ending your session on the server..." : ""}
          </span>
        </div>
        {error && !confirming && (
          <p role="alert" className="rise mt-4 flex items-start gap-2 text-base" style={{ color: ink }}>
            <Icons.AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            {error}
          </p>
        )}
      </section>

      <section aria-labelledby="delete-title" className="mt-12 px-1 sm:px-2">
        <h2 id="delete-title" className="text-2xl font-bold" style={headingStyle}>
          delete account
        </h2>
        <p className="mt-2 text-base leading-relaxed" style={{ maxWidth: "60ch" }}>
          this removes your account and every note in it, from the server and from every device you've signed in on. it can't be undone, and there is no password reset in this version, so a deleted account can't be recovered.
        </p>

        {!confirming && (
          <button
            ref={openBtnRef}
            type="button"
            className={`${btn} hoverable mt-6`}
            style={outlineBtn}
            aria-expanded="false"
            aria-controls="delete-panel"
            disabled={busy !== null}
            onClick={() => { setError(""); setConfirming(true); }}
          >
            <Icons.Trash aria-hidden="true" className="h-4 w-4" />
            Delete my account
          </button>
        )}

        {confirming && (
          <form
            id="delete-panel"
            className="rise mt-6 p-6 sm:p-8"
            style={{ borderRadius: brand.radius, border: `1px solid ${ink}`, backgroundColor: brand.backgroundColor }}
            aria-labelledby="confirm-title"
            onKeyDown={(e) => { if (e.key === "Escape" && busy === null) cancelDelete(); }}
            onSubmit={(e) => {
              e.preventDefault();
              if (matches && busy === null) run("delete");
            }}
          >
            <h3 id="confirm-title" className="text-lg font-semibold" style={{ color: ink, fontFamily: brand.fontHeading }}>
              this will permanently delete
            </h3>
            <ul className="mt-3 space-y-2 text-base">
              <li className="flex items-center gap-2">
                <Icons.X aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>your account, <strong style={{ color: ink }}>{ACCOUNT.email}</strong></span>
              </li>
              <li className="flex items-center gap-2" style={{ fontVariantNumeric: "tabular-nums" }}>
                <Icons.X aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>all <strong style={{ color: ink }}>{ACCOUNT.noteCount} notes</strong> you've written</span>
              </li>
              <li className="flex items-center gap-2">
                <Icons.X aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>every session, including this one</span>
              </li>
            </ul>

            <div className="mt-6">
              <Label htmlFor="confirm-email" className="text-base font-semibold" style={{ color: ink }}>
                Type your email to confirm
              </Label>
              <p id="confirm-help" className="mb-2 text-sm">
                enter {ACCOUNT.email} exactly. the delete button unlocks when it matches.
              </p>
              <Input
                id="confirm-email"
                ref={inputRef}
                type="email"
                autoComplete="off"
                value={typed}
                disabled={busy !== null}
                aria-describedby="confirm-help"
                aria-invalid={typed.length > 0 && !matches ? "true" : undefined}
                onChange={(e) => { setTyped(e.target.value); setError(""); }}
                style={{ borderRadius: brand.radius, minHeight: 48, color: ink, borderColor: hair, fontFamily: brand.fontBody }}
              />
              {typed.length > 0 && !matches && (
                <p className="mt-2 text-sm" style={{ color: ink }}>that doesn't match your email yet.</p>
              )}
            </div>

            {error && (
              <p role="alert" className="rise mt-4 flex items-start gap-2 text-base" style={{ color: ink }}>
                <Icons.AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                className={`${btn} hoverable`}
                style={ghostBtn}
                disabled={busy !== null}
                onClick={cancelDelete}
              >
                Keep my account
              </button>
              <button
                type="submit"
                className={`${btn} hoverable`}
                style={{ ...outlineBtn, borderWidth: 2 }}
                disabled={!matches || busy !== null}
              >
                {busy === "delete" ? (<><Spinner /> Deleting</>) : (<><Icons.Trash aria-hidden="true" className="h-4 w-4" /> Delete account and notes</>)}
              </button>
            </div>
            <p role="status" className="mt-3 text-sm">
              {busy === "delete" ? "removing your notes and account from the server..." : ""}
            </p>
          </form>
        )}
      </section>
    </div>
  );
}
