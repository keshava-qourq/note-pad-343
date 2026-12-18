// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Separator } = UI;

const KNOWN_EMAIL = "maya.lindqvist@example.com";

const POINTS = [
  { icon: "lock", title: "private to you", body: "Only your account can open, search or change your notes." },
  { icon: "save", title: "saved as you type", body: "Pause for a moment and the latest words are on the server." },
  { icon: "sync", title: "same notes everywhere", body: "Pick up on your phone where you left off on your computer." },
];

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPw, setShowPw] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [busy, setBusy] = React.useState(false);
  const [formError, setFormError] = React.useState("");
  const [signedIn, setSignedIn] = React.useState(false);
  const [expiredNote, setExpiredNote] = React.useState(true);
  const [online, setOnline] = React.useState(typeof navigator === "undefined" ? true : navigator.onLine !== false);
  const [offlineHit, setOfflineHit] = React.useState(false);
  const emailRef = React.useRef(null);
  const pwRef = React.useRef(null);
  const timer = React.useRef(null);

  React.useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const ink = `color-mix(in srgb, ${brand.primaryColor} 30%, black)`;
  const link = `color-mix(in srgb, ${brand.primaryColor} 55%, black)`;
  const tint = `color-mix(in srgb, ${brand.primaryColor} 8%, ${brand.backgroundColor})`;
  const tintStrong = `color-mix(in srgb, ${brand.primaryColor} 14%, ${brand.backgroundColor})`;
  const accentTint = `color-mix(in srgb, ${brand.accentColor} 18%, ${brand.backgroundColor})`;
  const ruled = `repeating-linear-gradient(to bottom, transparent 0, transparent 31px, color-mix(in srgb, ${brand.primaryColor} 12%, transparent) 31px, color-mix(in srgb, ${brand.primaryColor} 12%, transparent) 32px)`;

  const validate = () => {
    const next = {};
    const trimmed = email.trim();
    if (!trimmed) next.email = "enter the email address you signed up with.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) next.email = "that doesn't look like an email address. check for a missing @ or dot.";
    if (!password) next.password = "enter your password.";
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    if (busy || signedIn) return;
    setFormError("");
    setOfflineHit(false);
    const next = validate();
    setErrors(next);
    if (next.email) { emailRef.current && emailRef.current.focus(); return; }
    if (next.password) { pwRef.current && pwRef.current.focus(); return; }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setOnline(false);
      setOfflineHit(true);
      return;
    }
    setBusy(true);
    setExpiredNote(false);
    timer.current = setTimeout(() => {
      setBusy(false);
      if (email.trim().toLowerCase() === KNOWN_EMAIL && password.length >= 8) {
        setSignedIn(true);
        timer.current = setTimeout(() => navigate("notes"), 900);
      } else {
        setFormError("that email and password don't match an account. check both and try again.");
        pwRef.current && pwRef.current.focus();
      }
    }, 900);
  };

  const fieldStyle = (bad) => ({
    borderRadius: brand.radius,
    border: `1px solid ${bad ? ink : brand.neutralColor}`,
    backgroundColor: brand.backgroundColor,
    color: ink,
    minHeight: 48,
  });

  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-2" style={{ backgroundColor: brand.backgroundColor, color: brand.neutralColor, fontFamily: brand.fontBody }}>
      <style>{`
        .nb-focus:focus-visible { outline: 3px solid ${ink}; outline-offset: 2px; }
        .nb-link { text-decoration: underline; text-underline-offset: 3px; transition: color 120ms; }
        .nb-link:hover { text-decoration-thickness: 2px; }
        .nb-primary { transition: transform 120ms, filter 120ms; }
        .nb-primary:hover:not(:disabled) { filter: brightness(0.96); }
        .nb-primary:active:not(:disabled) { transform: translateY(1px); }
        .nb-primary:disabled { opacity: 0.7; cursor: progress; }
        .nb-enter { animation: nbEnter 220ms ease-out; }
        .nb-spin { animation: nbSpin 800ms linear infinite; }
        @keyframes nbEnter { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        @keyframes nbSpin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .nb-enter, .nb-spin { animation: none; } .nb-primary { transition: none; } }
      `}</style>

      <aside className="relative flex flex-col justify-between gap-8 px-6 py-8 sm:px-12 sm:py-12 lg:min-h-screen lg:px-16 lg:py-16" style={{ backgroundColor: tint, backgroundImage: ruled, backgroundPositionY: 8 }} aria-label="about notepad">
        <span aria-hidden="true" className="absolute top-0 bottom-0 hidden sm:block" style={{ left: 48, width: 1, backgroundColor: brand.accentColor, opacity: 0.7 }} />
        <div className="sm:pl-8">
          <p className="text-xl font-semibold" style={{ fontFamily: brand.fontHeading, color: ink }}>Notepad</p>
        </div>
        <div className="sm:pl-8">
          <h2 className="text-3xl font-semibold italic leading-tight sm:text-4xl" style={{ fontFamily: brand.fontHeading, color: ink }}>
            your notes, kept to yourself.
          </h2>
          <ul className="mt-8 hidden space-y-4 lg:block" style={{ maxWidth: 400 }}>
            {POINTS.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center" style={{ backgroundColor: tintStrong, borderRadius: brand.radius, color: ink }} aria-hidden="true">
                  {p.icon === "lock" ? <Icons.User width={16} height={16} /> : p.icon === "save" ? <Icons.CheckCircle width={16} height={16} /> : <Icons.Clock width={16} height={16} />}
                </span>
                <div>
                  <p className="font-semibold" style={{ color: ink }}>{p.title}</p>
                  <p className="text-base leading-6">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="hidden text-sm sm:pl-8 lg:block">notes need a connection. there is no offline mode.</p>
      </aside>

      <main className="flex items-center justify-center px-6 py-12 sm:px-12 lg:py-16">
        <div className="w-full" style={{ maxWidth: 400 }}>
          <h1 className="text-4xl font-semibold italic leading-tight" style={{ fontFamily: brand.fontHeading, color: ink }}>sign in</h1>
          <p className="mt-2 text-base leading-6">pick up your notes where you left them.</p>

          <div className="mt-6 space-y-4" aria-live="polite">
            {expiredNote && !signedIn && (
              <div className="nb-enter flex items-start gap-3 p-4" role="status" style={{ backgroundColor: accentTint, borderRadius: brand.radius, color: ink }}>
                <Icons.Clock width={20} height={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                <p className="flex-1 text-base leading-6">your session ended after a period of inactivity. sign in again to keep editing. anything you had already saved is safe.</p>
                <button type="button" onClick={() => setExpiredNote(false)} aria-label="dismiss session notice" className="nb-focus -m-2 flex h-11 w-11 shrink-0 items-center justify-center" style={{ borderRadius: brand.radius, color: ink }}>
                  <Icons.X width={18} height={18} aria-hidden="true" />
                </button>
              </div>
            )}
            {!online && (
              <div className="nb-enter flex items-start gap-3 p-4" role="status" style={{ backgroundColor: accentTint, borderRadius: brand.radius, color: ink }}>
                <Icons.AlertCircle width={20} height={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p className="font-semibold">you're offline</p>
                  <p className="text-base leading-6">signing in needs a connection. {offlineHit ? "nothing was sent, and what you typed is still here." : "what you type here stays on screen."}</p>
                  <button type="button" onClick={() => { const ok = navigator.onLine !== false; setOnline(ok); if (ok) setOfflineHit(false); }} className="nb-focus nb-link mt-2 inline-flex min-h-[44px] items-center font-semibold" style={{ color: link, borderRadius: brand.radius }}>
                    check connection again
                  </button>
                </div>
              </div>
            )}
            {formError && (
              <div className="nb-enter flex items-start gap-3 p-4" role="alert" style={{ backgroundColor: accentTint, borderRadius: brand.radius, color: ink }}>
                <Icons.AlertCircle width={20} height={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                <p className="text-base leading-6">{formError}</p>
              </div>
            )}
            {signedIn && (
              <div className="nb-enter flex items-start gap-3 p-4" role="status" style={{ backgroundColor: tintStrong, borderRadius: brand.radius, color: ink }}>
                <Icons.CheckCircle width={20} height={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                <p className="text-base leading-6">signed in. opening your notes.</p>
              </div>
            )}
          </div>

          <form onSubmit={submit} noValidate className="mt-6 space-y-6" aria-label="sign in">
            <div className="space-y-2">
              <Label htmlFor="signin-email" style={{ color: ink, fontWeight: 600 }}>email address</Label>
              <Input
                id="signin-email"
                ref={emailRef}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: undefined }); }}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "signin-email-error" : undefined}
                disabled={busy || signedIn}
                className="nb-focus w-full px-4 text-base"
                style={fieldStyle(errors.email)}
              />
              {errors.email && (
                <p id="signin-email-error" className="nb-enter flex items-start gap-2 text-base leading-6" style={{ color: ink }}>
                  <Icons.AlertCircle width={18} height={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="signin-password" style={{ color: ink, fontWeight: 600 }}>password</Label>
              <div className="relative">
                <Input
                  id="signin-password"
                  ref={pwRef}
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors({ ...errors, password: undefined }); }}
                  aria-invalid={errors.password ? "true" : "false"}
                  aria-describedby={errors.password ? "signin-password-error" : undefined}
                  disabled={busy || signedIn}
                  className="nb-focus w-full pl-4 pr-14 text-base"
                  style={fieldStyle(errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  aria-label={showPw ? "hide password" : "show password"}
                  aria-pressed={showPw}
                  className="nb-focus absolute right-0 top-0 flex h-full w-12 items-center justify-center"
                  style={{ color: ink, borderRadius: brand.radius }}
                >
                  {showPw ? <Icons.X width={18} height={18} aria-hidden="true" /> : <Icons.Search width={18} height={18} aria-hidden="true" />}
                </button>
              </div>
              {errors.password && (
                <p id="signin-password-error" className="nb-enter flex items-start gap-2 text-base leading-6" style={{ color: ink }}>
                  <Icons.AlertCircle width={18} height={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={busy || signedIn}
              className="nb-primary nb-focus w-full px-6 text-base font-semibold"
              style={{ backgroundColor: brand.accentColor, color: ink, borderRadius: brand.radius, minHeight: 48 }}
            >
              {busy ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="nb-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.3" /><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                  signing you in
                </span>
              ) : signedIn ? "signed in" : "sign in"}
            </Button>
          </form>

          <Separator className="my-8" />

          <p className="text-base leading-6">
            new to notepad?{" "}
            <button type="button" onClick={() => navigate("sign-up")} className="nb-focus nb-link inline-flex min-h-[44px] items-center font-semibold" style={{ color: link, borderRadius: brand.radius }}>
              create an account
            </button>
          </p>
          <p className="mt-4 text-sm leading-5">
            trying the prototype? use {KNOWN_EMAIL} with any password of 8 or more characters. anything else shows the mismatch message.
          </p>
        </div>
      </main>
    </div>
  );
}
