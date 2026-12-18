// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Switch, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Check, Clock, Trash, Edit, ArrowLeft, AlertCircle, CheckCircle } = Icons;

const BASE_TS = new Date(2026, 11, 18, 10, 5).getTime();
const T0 = Date.now();
const nowTs = () => BASE_TS + (Date.now() - T0);
const at = (m, d, h, mi) => new Date(2026, m, d, h, mi).getTime();

const SEED_NOTES = [
  { id: "n1", title: "Allotment plan for spring", body: "Beds 1 and 2: broad beans, then leeks.\nOrder seed potatoes (Charlotte) before 15 Jan.\nFix the cold frame hinge.\n\nSeed prices checked: *organic* packets <£3 at the garden centre.", created_at: at(10, 29, 18, 5), updated_at: at(11, 18, 9, 12) },
  { id: "n2", title: "Gift ideas for Mum", body: "Walking socks, size 5.\nThe small ceramic jug from the Lewes market.\nA year of the gardening magazine.", created_at: at(11, 2, 21, 30), updated_at: at(11, 17, 20, 45) },
  { id: "n3", title: "Book club: The Overstory", body: "Chapters 1 to 9 by Thursday.\nQuestion to raise: why does Patricia's story feel so quiet?", created_at: at(10, 20, 19, 0), updated_at: at(11, 14, 22, 10) },
  { id: "n4", title: "Boiler service checklist", body: "Ask about the pressure dropping on cold mornings.\nBleed the upstairs radiators first.\nBooked for Tuesday 22 Dec, morning slot.", created_at: at(11, 1, 8, 15), updated_at: at(11, 9, 8, 40) },
  { id: "n5", title: "Sourdough ratios", body: "500 g flour, 350 g water, 100 g starter, 10 g salt.\nBulk ferment 5 hours at kitchen temperature.", created_at: at(10, 11, 16, 20), updated_at: at(11, 2, 17, 5) },
  { id: "n6", title: "Packing list, Lisbon", body: "Rain jacket, good walking shoes, adaptor, the paperback.", created_at: at(10, 20, 10, 0), updated_at: at(10, 24, 12, 30) },
];

const PREVIEWS = [
  { key: "online", label: "Connected" },
  { key: "offline", label: "Offline" },
  { key: "expired", label: "Session ended" },
  { key: "foreign", label: "Someone else's note" },
];

const pad = (n) => String(n).padStart(2, "0");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const clock = (ts) => { const d = new Date(ts); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
const when = (ts) => {
  const d = new Date(ts), n = new Date(nowTs());
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(n) - day(d)) / 86400000);
  if (diff === 0) return "Today, " + clock(ts);
  if (diff === 1) return "Yesterday, " + clock(ts);
  return d.getDate() + " " + MONTHS[d.getMonth()] + ", " + clock(ts);
};

export default function Screen() {
  const navigate = useNavigate();
  const [notes, setNotes] = React.useState(SEED_NOTES);
  const [activeId, setActiveId] = React.useState("n1");
  const [draft, setDraft] = React.useState({ title: SEED_NOTES[0].title, body: SEED_NOTES[0].body });
  const [status, setStatus] = React.useState("idle");
  const [savedAt, setSavedAt] = React.useState(SEED_NOTES[0].updated_at);
  const [rev, setRev] = React.useState(0);
  const [preview, setPreview] = React.useState("online");
  const [loading, setLoading] = React.useState(true);
  const [confirming, setConfirming] = React.useState(false);
  const [deleteError, setDeleteError] = React.useState("");
  const [deleted, setDeleted] = React.useState(null);
  const [blocked, setBlocked] = React.useState(false);
  const delayRef = React.useRef(800);
  const cancelRef = React.useRef(null);
  const deleteBtnRef = React.useRef(null);

  const ink = `color-mix(in srgb, ${brand.primaryColor} 30%, black)`;
  const tint = `color-mix(in srgb, ${brand.primaryColor} 7%, ${brand.backgroundColor})`;
  const tintStrong = `color-mix(in srgb, ${brand.primaryColor} 14%, ${brand.backgroundColor})`;
  const edge = `color-mix(in srgb, ${brand.neutralColor} 65%, ${brand.backgroundColor})`;
  const ruled = `color-mix(in srgb, ${brand.primaryColor} 20%, ${brand.backgroundColor})`;
  const warnBg = `color-mix(in srgb, ${brand.accentColor} 20%, ${brand.backgroundColor})`;
  const warnInk = `color-mix(in srgb, ${brand.accentColor} 40%, black)`;
  const r = brand.radius;

  const failReason = preview === "offline" ? "offline" : preview === "expired" ? "expired" : null;
  const hasContent = draft.title.trim() !== "" || draft.body.trim() !== "";
  const active = notes.find((n) => n.id === activeId);
  const sorted = [...notes].sort((a, b) => b.updated_at - a.updated_at);

  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  function persist(id, d) {
    const ts = nowTs();
    const nid = id || "n" + ts;
    setNotes((p) =>
      p.some((n) => n.id === nid)
        ? p.map((n) => (n.id === nid ? { ...n, title: d.title, body: d.body, updated_at: ts } : n))
        : [{ id: nid, title: d.title, body: d.body, created_at: ts, updated_at: ts }, ...p]
    );
    return { nid, ts };
  }

  React.useEffect(() => {
    if (status !== "dirty") return undefined;
    let t2;
    const t1 = setTimeout(() => {
      if (!hasContent) { setStatus("idle"); return; }
      if (failReason) { setStatus("failed"); return; }
      setStatus("saving");
      t2 = setTimeout(() => {
        const { nid, ts } = persist(activeId, draft);
        setActiveId(nid);
        setSavedAt(ts);
        setStatus("saved");
      }, 500);
    }, delayRef.current);
    return () => { clearTimeout(t1); clearTimeout(t2); };
    // eslint-disable-next-line
  }, [rev]);

  React.useEffect(() => {
    if (confirming && cancelRef.current) cancelRef.current.focus();
  }, [confirming]);

  function edit(patch) {
    setDraft((d) => ({ ...d, ...patch }));
    delayRef.current = 800;
    setBlocked(false);
    setDeleted(null);
    setStatus("dirty");
    setRev((x) => x + 1);
  }

  function saveNow() {
    delayRef.current = 0;
    setBlocked(false);
    setStatus("dirty");
    setRev((x) => x + 1);
  }

  function leave() {
    if (status === "failed") { setBlocked(true); return false; }
    if ((status === "dirty" || status === "saving") && !failReason && hasContent) persist(activeId, draft);
    return true;
  }

  function openNote(n) {
    if (n.id === activeId && !deleted) return;
    if (!leave()) return;
    setActiveId(n.id);
    setDraft({ title: n.title, body: n.body });
    setSavedAt(n.updated_at);
    setStatus("idle");
    setRev((x) => x + 1);
    setDeleted(null);
    setConfirming(false);
    setDeleteError("");
  }

  function startNew() {
    if (!leave()) return;
    setActiveId(null);
    setDraft({ title: "", body: "" });
    setStatus("idle");
    setRev((x) => x + 1);
    setDeleted(null);
    setConfirming(false);
    setDeleteError("");
  }

  function closeConfirm() {
    setConfirming(false);
    setDeleteError("");
    if (deleteBtnRef.current) deleteBtnRef.current.focus();
  }

  function doDelete() {
    if (failReason) {
      setDeleteError(
        failReason === "offline"
          ? "Nothing was deleted. Deleting needs a connection, so try again when you're back online."
          : "Nothing was deleted. Your session has ended, so sign in again first."
      );
      return;
    }
    const label = draft.title.trim() || "Untitled";
    setNotes((p) => p.filter((n) => n.id !== activeId));
    setDeleted({ title: label });
    setConfirming(false);
    setDeleteError("");
    setActiveId(null);
    setDraft({ title: "", body: "" });
    setStatus("idle");
    setRev((x) => x + 1);
  }

  const outlineBtn = {
    border: `1px solid ${edge}`,
    borderRadius: r,
    color: ink,
    backgroundColor: brand.backgroundColor,
  };
  const btn = "ne-focus ne-press inline-flex min-h-[44px] items-center justify-center gap-2 px-4 text-[15px] font-semibold";

  /* ---------- status line ---------- */
  let statusNode;
  if (status === "failed") {
    const msg = failReason === "expired"
      ? "Not saved. Your session has ended, so the latest changes didn't reach your account. Your text is still here."
      : "Not saved. You're offline and notes need a connection. Your text is still here.";
    statusNode = (
      <div key="failed" className="ne-fade flex flex-wrap items-start gap-3 p-3" style={{ backgroundColor: warnBg, color: warnInk, borderRadius: r }}>
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p className="min-w-[200px] flex-1 text-[15px] font-semibold leading-snug">{msg}</p>
        {failReason === "expired" && (
          <button type="button" onClick={() => navigate("sign-in")} className={btn} style={{ ...outlineBtn, color: warnInk }}>Sign in again</button>
        )}
      </div>
    );
  } else if (blocked) {
    statusNode = null;
  } else {
    const map = {
      idle: [CheckCircle, active || draft.title || draft.body ? "All changes saved" : "Start typing and it saves itself"],
      dirty: [Clock, "Changes waiting to save"],
      saving: [Clock, "Saving to your account"],
      saved: [CheckCircle, "Saved at " + clock(savedAt)],
    };
    const [Ic, text] = map[status];
    statusNode = (
      <p key={status} className="ne-fade flex items-center gap-2 text-[15px]" style={{ color: status === "saved" ? ink : brand.neutralColor, fontWeight: status === "saved" ? 600 : 400 }}>
        <Ic className="h-5 w-5" aria-hidden="true" />
        <span style={{ fontVariantNumeric: "tabular-nums" }}>{text}</span>
      </p>
    );
  }

  /* ---------- editor panel ---------- */
  let main;
  if (loading) {
    main = (
      <div className="space-y-4 p-6 sm:p-8" aria-busy="true" aria-label="Opening your note">
        <div className="ne-pulse h-4 w-24" style={{ backgroundColor: tintStrong, borderRadius: r }} />
        <div className="ne-pulse h-11 w-full" style={{ backgroundColor: tintStrong, borderRadius: r }} />
        <div className="ne-pulse h-4 w-16" style={{ backgroundColor: tintStrong, borderRadius: r }} />
        <div className="ne-pulse h-72 w-full" style={{ backgroundColor: tintStrong, borderRadius: r }} />
        <p className="text-[15px]" style={{ color: brand.neutralColor }}>Fetching your note from your account...</p>
      </div>
    );
  } else if (preview === "foreign") {
    main = (
      <div className="p-6 sm:p-10">
        <AlertCircle className="mb-4 h-8 w-8" style={{ color: warnInk }} aria-hidden="true" />
        <h2 className="text-2xl font-semibold" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", color: ink }}>This note isn't yours to open</h2>
        <p className="mt-3 max-w-md text-base leading-relaxed" style={{ color: brand.neutralColor }}>
          Notes are private to whoever wrote them, so nothing from this address is shown. If you followed an old link or typed an address by hand, head back to your own notes.
        </p>
        <button type="button" onClick={() => navigate("notes")} className={btn + " mt-6"} style={{ backgroundColor: brand.accentColor, color: ink, borderRadius: r }}>
          Back to your notes
        </button>
      </div>
    );
  } else if (deleted) {
    main = (
      <div className="ne-fade p-6 sm:p-10" role="status">
        <CheckCircle className="mb-4 h-8 w-8" style={{ color: ink }} aria-hidden="true" />
        <h2 className="text-2xl font-semibold" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", color: ink }}>Note deleted</h2>
        <p className="mt-3 max-w-md text-base leading-relaxed" style={{ color: brand.neutralColor }}>
          "{deleted.title}" is gone from the server and from your list on every device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => navigate("notes")} className={btn} style={{ backgroundColor: brand.accentColor, color: ink, borderRadius: r }}>Back to your notes</button>
          <button type="button" onClick={startNew} className={btn} style={outlineBtn}><Plus className="h-4 w-4" aria-hidden="true" />Write a new note</button>
        </div>
      </div>
    );
  } else {
    main = (
      <div className="p-5 sm:p-8">
        <div className="space-y-2">
          <label htmlFor="note-title" className="block text-[15px] font-semibold" style={{ color: ink }}>Title</label>
          <input
            id="note-title"
            type="text"
            value={draft.title}
            onChange={(e) => edit({ title: e.target.value })}
            aria-describedby="title-help"
            autoComplete="off"
            className="ne-focus w-full min-h-[48px] px-4 text-xl font-semibold"
            style={{ border: `1px solid ${edge}`, borderRadius: r, backgroundColor: brand.backgroundColor, color: ink, fontFamily: brand.fontHeading }}
          />
          <p id="title-help" className="text-sm" style={{ color: brand.neutralColor }}>Leave it empty and your list will call this note Untitled.</p>
        </div>

        <div className="mt-6 space-y-2">
          <div className="flex items-end justify-between gap-3">
            <label htmlFor="note-body" className="block text-[15px] font-semibold" style={{ color: ink }}>Note</label>
            <span className="text-sm" style={{ color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }}>{draft.body.length} characters</span>
          </div>
          <textarea
            id="note-body"
            value={draft.body}
            onChange={(e) => edit({ body: e.target.value })}
            aria-describedby="body-help"
            rows={12}
            className="ne-focus ne-ruled w-full min-h-[320px] px-4 text-base"
            style={{
              border: `1px solid ${edge}`,
              borderRadius: r,
              color: ink,
              fontFamily: brand.fontBody,
              lineHeight: "32px",
              paddingTop: 4,
              paddingBottom: 8,
              backgroundColor: brand.backgroundColor,
              backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent 31px, ${ruled} 31px, ${ruled} 32px)`,
              backgroundAttachment: "local",
              resize: "vertical",
            }}
          />
          <p id="body-help" className="text-sm" style={{ color: brand.neutralColor }}>Plain text only. Symbols like * and &lt; stay exactly as you type them.</p>
        </div>

        <div className="mt-6 space-y-3" aria-live="polite" role="status">
          {statusNode}
          {blocked && (
            <p className="ne-fade flex items-start gap-2 text-[15px] font-semibold" style={{ color: warnInk }}>
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              Retry saving this note before you open another one, so your latest text isn't lost.
            </p>
          )}
        </div>

        {confirming && (
          <div
            role="alertdialog"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-desc"
            onKeyDown={(e) => { if (e.key === "Escape") closeConfirm(); }}
            className="ne-fade mt-6 p-5"
            style={{ backgroundColor: warnBg, borderRadius: r }}
          >
            <h2 id="confirm-title" className="text-lg font-semibold" style={{ color: warnInk, fontFamily: brand.fontHeading }}>Delete "{draft.title.trim() || "Untitled"}"?</h2>
            <p id="confirm-desc" className="mt-1 text-[15px] leading-relaxed" style={{ color: warnInk }}>
              This removes the note from the server and from your list for good. It can't be undone.
            </p>
            {deleteError && (
              <p role="alert" className="mt-3 flex items-start gap-2 text-[15px] font-semibold" style={{ color: warnInk }}>
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />{deleteError}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <button ref={cancelRef} type="button" onClick={closeConfirm} className={btn} style={outlineBtn}>Keep note</button>
              <button type="button" onClick={doDelete} className={btn} style={{ border: `2px solid ${warnInk}`, borderRadius: r, color: warnInk, backgroundColor: brand.backgroundColor }}>
                <Trash className="h-4 w-4" aria-hidden="true" />Delete note
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          {activeId ? (
            <button ref={deleteBtnRef} type="button" onClick={() => setConfirming(true)} aria-expanded={confirming} className={btn} style={outlineBtn}>
              <Trash className="h-4 w-4" aria-hidden="true" />Delete note
            </button>
          ) : <span />}
          <button
            type="button"
            onClick={saveNow}
            disabled={status === "saving" || !hasContent}
            className={btn}
            style={{ backgroundColor: brand.accentColor, color: ink, borderRadius: r, opacity: status === "saving" || !hasContent ? 0.5 : 1, cursor: status === "saving" || !hasContent ? "not-allowed" : "pointer" }}
          >
            <Check className="h-4 w-4" aria-hidden="true" />{status === "failed" ? "Retry saving" : "Save now"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12" style={{ fontFamily: brand.fontBody, color: ink }}>
      <style>{`
        .ne-focus:focus-visible{outline:3px solid ${ink};outline-offset:2px}
        .ne-press{transition:transform 120ms ease,opacity 120ms ease,background-color 120ms ease}
        .ne-press:hover:not(:disabled){opacity:.88}
        .ne-press:active:not(:disabled){transform:translateY(1px)}
        .ne-fade{animation:ne-fade 220ms ease-out both}
        .ne-pulse{animation:ne-pulse 1.4s ease-in-out infinite}
        @keyframes ne-fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
        @keyframes ne-pulse{0%,100%{opacity:1}50%{opacity:.45}}
        @media (prefers-reduced-motion:reduce){.ne-fade,.ne-pulse{animation:none}.ne-press{transition:none}}
      `}</style>

      <header>
        <button type="button" onClick={() => navigate("notes")} className="ne-focus ne-press -ml-2 inline-flex min-h-[44px] items-center gap-2 px-2 text-[15px] font-semibold" style={{ color: ink, borderRadius: r }}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />All notes
        </button>
        <h1 className="mt-2 text-4xl font-semibold leading-tight" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", color: ink }}>
          {activeId ? "Edit note" : "New note"}
        </h1>
        <p className="mt-2 max-w-xl text-base leading-relaxed" style={{ color: brand.neutralColor }}>
          Only you can see this note. It lives on your account, so it's waiting on your phone and your computer.
        </p>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_288px]">
        <section aria-label="Note editor" style={{ backgroundColor: tint, borderRadius: r }}>
          {main}
          {!loading && preview !== "foreign" && !deleted && (
            <p className="px-5 pb-5 text-sm sm:px-8 sm:pb-8" style={{ color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }}>
              {active
                ? "Created " + when(active.created_at) + ". Last edited " + when(active.updated_at) + "."
                : "Not saved yet. It's added to your list when you start writing."}
            </p>
          )}
        </section>

        <aside aria-labelledby="recent-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 id="recent-heading" className="text-xl font-semibold" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", color: ink }}>Recently edited</h2>
            <button type="button" onClick={startNew} className={btn} style={outlineBtn}>
              <Plus className="h-4 w-4" aria-hidden="true" />New note
            </button>
          </div>
          {sorted.length === 0 ? (
            <Empty title="Your notebook is empty" description="Write a first note on the left. It saves itself as you type." />
          ) : (
            <ul className="space-y-1">
              {sorted.slice(0, 6).map((n) => {
                const cur = n.id === activeId && !deleted && preview !== "foreign";
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => openNote(n)}
                      aria-current={cur ? "true" : undefined}
                      className="ne-focus ne-press flex min-h-[56px] w-full flex-col justify-center px-3 py-2 text-left"
                      style={{ borderRadius: r, backgroundColor: cur ? tintStrong : "transparent", color: ink }}
                    >
                      <span className="truncate text-[15px] font-semibold">{n.title.trim() || "Untitled"}</span>
                      <span className="text-sm" style={{ color: brand.neutralColor, fontVariantNumeric: "tabular-nums" }}>{when(n.updated_at)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>

      <div className="mt-12 p-4" style={{ backgroundColor: tint, borderRadius: r }}>
        <h2 className="text-base font-semibold" style={{ color: ink }}>Preview the connection</h2>
        <p className="mt-1 text-sm" style={{ color: brand.neutralColor }}>For this prototype only. Switch the state, then type in the note to see how saving responds.</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Connection state to preview">
          {PREVIEWS.map((p) => {
            const on = preview === p.key;
            return (
              <button
                key={p.key}
                type="button"
                aria-pressed={on}
                onClick={() => { setPreview(p.key); setBlocked(false); setDeleteError(""); }}
                className="ne-focus ne-press inline-flex min-h-[44px] items-center gap-2 px-4 text-[15px] font-semibold"
                style={{ borderRadius: r, border: `1px solid ${edge}`, backgroundColor: on ? ink : brand.backgroundColor, color: on ? brand.backgroundColor : ink }}
              >
                {on && <Check className="h-4 w-4" aria-hidden="true" />}{p.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
