// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Search, Check, X, FileText, Clock, AlertCircle } = Icons;

const NOW = new Date("2026-12-18T10:30:00");

const NOTES = [
  { id: "n1", title: "Sourdough feeding schedule", body: "Feed at 7 in the morning and 7 in the evening. Equal parts flour and water, 50 g each. If it smells sharp, feed twice before baking. Bake on Saturday.", updated_at: "2026-12-18T09:42:00" },
  { id: "n2", title: "Lisbon packing list", body: "Passport, charger, rain jacket, the good walking shoes. Book the 28 tram early. Pastéis de nata at the place near the river.", updated_at: "2026-12-18T08:15:00" },
  { id: "n3", title: "", body: "call Dad about Sunday lunch, bring the lemon tart", updated_at: "2026-12-17T21:10:00" },
  { id: "n4", title: "Allotment planting plan", body: "Garlic is in. Broad beans next to the north fence. Order seed potatoes in January. *Move the compost bin* before the frost <important>.", updated_at: "2026-12-16T18:30:00" },
  { id: "n5", title: "Gift ideas", body: "Mara: linen apron or the ceramic pour-over set. Jonas: second-hand cookbook about fermentation. Budget 120 in total.", updated_at: "2026-12-14T12:00:00" },
  { id: "n6", title: "Book list for winter", body: "The Overstory, Braiding Sweetgrass, something light for the train. Ask Elin about the Finnish novel she mentioned.", updated_at: "2026-12-09T20:45:00" },
  { id: "n7", title: "Bike service checklist", body: "Brake pads front, chain wax, check tyre pressure at 4.5 bar. Booking at Velo Verde, Thursday after work.", updated_at: "2026-11-27T17:20:00" },
  { id: "n8", title: "Choir rehearsal notes", body: "Alto line bar 32 comes in late. Breathe after “light”. Warm-up: lip trills, then sirens. Concert on 20 Dec at the church.", updated_at: "2026-11-12T21:05:00" },
];

const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const daysAgo = (iso) => Math.round((dayStart(NOW) - dayStart(new Date(iso))) / 86400000);
const pad = (n) => String(n).padStart(2, "0");
const clock = (iso) => { const d = new Date(iso); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };

function stamp(iso) {
  const n = daysAgo(iso);
  if (n === 0) return "Today, " + clock(iso);
  if (n === 1) return "Yesterday, " + clock(iso);
  if (n < 7) return new Date(iso).toLocaleDateString("en-GB", { weekday: "short" });
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
function groupOf(iso) {
  const n = daysAgo(iso);
  return n === 0 ? "Today" : n < 7 ? "Earlier this week" : "Earlier";
}

function snippet(body, q) {
  const flat = body.replace(/\s+/g, " ").trim();
  if (!q) return flat;
  const i = flat.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0 || i < 50) return flat;
  return "…" + flat.slice(i - 40);
}

function Marked({ text, q }) {
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const needle = q.toLowerCase();
  const out = [];
  let from = 0;
  let i = lower.indexOf(needle, from);
  let k = 0;
  while (i !== -1) {
    if (i > from) out.push(text.slice(from, i));
    out.push(
      <mark key={k++} style={{ background: "color-mix(in srgb, var(--accent) 38%, transparent)", color: "inherit", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3, borderRadius: 2 }}>
        {text.slice(i, i + needle.length)}
      </mark>
    );
    from = i + needle.length;
    i = lower.indexOf(needle, from);
  }
  if (from < text.length) out.push(text.slice(from));
  return <>{out}</>;
}

function StatePanel({ icon, title, body, action }) {
  return (
    <div className="nt-enter flex flex-col items-center px-4 py-12 text-center">
      <div aria-hidden="true" className="flex items-end justify-center" style={{ width: 96, height: 120, borderRadius: "48px 48px " + brand.radius + " " + brand.radius, background: "var(--tint2)", color: "var(--ink)", paddingBottom: 28 }}>
        {icon}
      </div>
      <h2 className="mt-6 text-2xl" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", fontWeight: 600, color: "var(--ink)" }}>{title}</h2>
      <p className="mt-2 max-w-sm text-base" style={{ color: "var(--muted)", lineHeight: 1.6 }}>{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [notes] = React.useState(NOTES);
  const [q, setQ] = React.useState("");
  const [view, setView] = React.useState("ready"); // ready | loading | empty | error | offline
  const [refreshing, setRefreshing] = React.useState(false);
  const [synced, setSynced] = React.useState("Synced 2 minutes ago");

  React.useEffect(() => {
    if (!refreshing) return undefined;
    const t = setTimeout(() => {
      setView("ready");
      setRefreshing(false);
      setSynced("Synced just now");
    }, 800);
    return () => clearTimeout(t);
  }, [refreshing]);

  React.useEffect(() => {
    const off = () => setView("offline");
    window.addEventListener("offline", off);
    return () => window.removeEventListener("offline", off);
  }, []);

  const reload = () => { setView("loading"); setRefreshing(true); };

  const term = q.trim();
  const base = view === "empty" ? [] : notes;
  const results = [...base]
    .filter((n) => !term || (n.title + " " + n.body).toLowerCase().includes(term.toLowerCase()))
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));

  const groups = [];
  results.forEach((n) => {
    const g = term ? "Matching notes" : groupOf(n.updated_at);
    let bucket = groups.find((x) => x.name === g);
    if (!bucket) { bucket = { name: g, items: [] }; groups.push(bucket); }
    bucket.items.push(n);
  });

  const ink = "color-mix(in srgb, " + brand.primaryColor + " 32%, black)";
  const canvas = "color-mix(in srgb, " + brand.accentColor + " 7%, " + brand.backgroundColor + ")";
  const tint = "color-mix(in srgb, " + brand.primaryColor + " 7%, " + canvas + ")";
  const tint2 = "color-mix(in srgb, " + brand.primaryColor + " 15%, " + canvas + ")";
  const muted = "color-mix(in srgb, " + brand.neutralColor + " 80%, black)";
  const rootVars = { "--ink": ink, "--tint": tint, "--tint2": tint2, "--muted": muted, "--accent": brand.accentColor, "--r": brand.radius };

  const offline = view === "offline";
  const syncText = offline ? "Not synced. A connection is needed." : view === "loading" ? "Syncing your notes" : synced;

  let status = "";
  if (view === "ready") status = term ? results.length + " of " + notes.length + " notes match “" + term + "”" : notes.length + " notes, newest edit first";

  return (
    <div className="min-h-full px-4 py-8 sm:px-8 sm:py-12" style={{ ...rootVars, background: canvas, color: ink, fontFamily: brand.fontBody }}>
      <style>{`
        .nt-focus:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
        .nt-row{transition:background-color .15s ease}
        .nt-row:hover{background:var(--tint2)}
        .nt-enter{animation:nt-in .25s ease-out both}
        .nt-skel{animation:nt-pulse 1.4s ease-in-out infinite}
        .nt-clamp{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        @keyframes nt-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
        @keyframes nt-pulse{50%{opacity:.5}}
        @media (min-width:1024px){.nt-arch{border-radius:140px 140px var(--r) var(--r);padding-top:72px;flex-direction:column;align-items:center;text-align:center}}
        @media (prefers-reduced-motion:reduce){.nt-enter,.nt-skel{animation:none}.nt-row{transition:none}}
      `}</style>

      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", fontWeight: 600, lineHeight: 1.15 }}>Your notes</h1>
            <p className="mt-2 text-base" style={{ color: "var(--muted)" }}>Only you can see these, and they follow you to every device you sign in on.</p>
          </div>
          {view !== "empty" ? (
            <Button
              className="nt-focus"
              disabled={offline}
              onClick={() => navigate("note-editor")}
              style={{ background: brand.accentColor, color: ink, borderRadius: brand.radius, minHeight: 48, paddingInline: 24, fontWeight: 700 }}
            >
              <Plus size={16} aria-hidden="true" /> New note
            </Button>
          ) : null}
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px] lg:items-start">
          <main>
            <div>
              <Label htmlFor="note-search" style={{ color: ink, fontWeight: 600 }}>Search titles and note text</Label>
              <div className="relative mt-2">
                <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ color: muted }} />
                <Input
                  id="note-search"
                  className="nt-focus w-full"
                  autoComplete="off"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="A word, a name, a place"
                  style={{ borderRadius: 9999, minHeight: 48, paddingLeft: 44, paddingRight: 48, background: brand.backgroundColor, color: ink, border: "1px solid color-mix(in srgb, " + brand.neutralColor + " 70%, " + brand.backgroundColor + ")" }}
                />
                {q ? (
                  <button type="button" aria-label="Clear search" onClick={() => setQ("")} className="nt-focus absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center" style={{ borderRadius: 9999, color: ink }}>
                    <X size={18} aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <p role="status" aria-live="polite" className="mt-2 min-h-[24px] text-sm" style={{ color: "var(--muted)" }}>{status}</p>
            </div>

            <section aria-label="Notes" aria-busy={view === "loading"} className="mt-4 p-2 sm:p-4" style={{ background: tint, borderRadius: brand.radius, boxShadow: "0 8px 24px color-mix(in srgb, " + brand.primaryColor + " 12%, transparent)" }}>
              {view === "loading" ? (
                <ul aria-hidden="true" className="space-y-2">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <li key={i} className="nt-skel px-4 py-4">
                      <div className="h-5 w-2/5 rounded-full" style={{ background: "var(--tint2)" }} />
                      <div className="mt-3 h-4 w-full rounded-full" style={{ background: "var(--tint2)" }} />
                      <div className="mt-2 h-4 w-3/4 rounded-full" style={{ background: "var(--tint2)" }} />
                    </li>
                  ))}
                </ul>
              ) : view === "error" ? (
                <StatePanel
                  icon={<AlertCircle size={32} />}
                  title="We couldn’t reach your notes"
                  body="The server didn’t answer, so the list can’t load. Your notes are safe. Give it a moment and try again."
                  action={<Button variant="secondary" className="nt-focus" onClick={reload} style={{ borderRadius: brand.radius, minHeight: 44 }}>Try again</Button>}
                />
              ) : offline ? (
                <StatePanel
                  icon={<AlertCircle size={32} />}
                  title="You’re offline"
                  body={term ? "Search needs a connection, and your words are still in the box. Reconnect, then try again." : "Notes live on the server, so listing them needs a connection. Nothing was changed. Reconnect, then try again."}
                  action={<Button variant="secondary" className="nt-focus" onClick={reload} style={{ borderRadius: brand.radius, minHeight: 44 }}>Try again</Button>}
                />
              ) : view === "empty" ? (
                <StatePanel
                  icon={<FileText size={32} />}
                  title="A quiet page, ready when you are"
                  body="You have no notes yet. Give your first one a title, or just start writing and it will be called Untitled."
                  action={
                    <Button className="nt-focus" onClick={() => navigate("note-editor")} style={{ background: brand.accentColor, color: ink, borderRadius: brand.radius, minHeight: 48, paddingInline: 24, fontWeight: 700 }}>
                      <Plus size={16} aria-hidden="true" /> New note
                    </Button>
                  }
                />
              ) : results.length === 0 ? (
                <StatePanel
                  icon={<Search size={32} />}
                  title={"Nothing found for “" + term + "”"}
                  body="No title or note text contains that word. Check the spelling, or try a shorter word."
                  action={<Button variant="secondary" className="nt-focus" onClick={() => setQ("")} style={{ borderRadius: brand.radius, minHeight: 44 }}>Clear search</Button>}
                />
              ) : (
                groups.map((g) => (
                  <section key={g.name} aria-labelledby={"g-" + g.name.replace(/\s/g, "-")} className="nt-enter pb-2">
                    <h2 id={"g-" + g.name.replace(/\s/g, "-")} className="px-4 pb-1 pt-4 text-xl" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", fontWeight: 600 }}>{g.name}</h2>
                    <ul>
                      {g.items.map((n) => (
                        <li key={n.id}>
                          <button type="button" onClick={() => navigate("note-editor")} className="nt-row nt-focus block w-full px-4 py-4 text-left" style={{ borderRadius: brand.radius, minHeight: 44 }}>
                            <span className="flex items-baseline justify-between gap-4">
                              <span className="text-lg" style={{ fontWeight: 700, fontStyle: n.title ? "normal" : "italic", color: n.title ? ink : muted }}>
                                {n.title ? <Marked text={n.title} q={term} /> : "Untitled"}
                              </span>
                              <time dateTime={n.updated_at} className="shrink-0 text-sm" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>{stamp(n.updated_at)}</time>
                            </span>
                            <span className="nt-clamp mt-1 text-base" style={{ color: muted, lineHeight: 1.5 }}>
                              <Marked text={snippet(n.body, term)} q={term} />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))
              )}
            </section>
          </main>

          <aside aria-label="Sync status" className="nt-arch flex flex-wrap items-center gap-x-6 gap-y-3 p-4 lg:sticky lg:top-8 lg:p-8" style={{ background: tint, borderRadius: brand.radius }}>
            <div>
              <p className="text-5xl" style={{ fontFamily: brand.fontHeading, fontStyle: "italic", fontWeight: 600, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{view === "empty" ? 0 : notes.length}</p>
              <p className="mt-1 text-base" style={{ color: muted }}>notes, all yours</p>
            </div>
            <p className="flex items-center gap-2 text-sm" style={{ color: ink }}>
              {offline ? <AlertCircle size={16} aria-hidden="true" /> : <Clock size={16} aria-hidden="true" />}
              <span>{syncText}</span>
            </p>
            <Button variant="secondary" className="nt-focus" onClick={reload} disabled={view === "loading"} style={{ borderRadius: brand.radius, minHeight: 44 }}>
              {view === "loading" ? "Refreshing" : "Refresh list"}
            </Button>
          </aside>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-sm" style={{ color: muted }}>
          <span>Preview a state:</span>
          {["ready", "loading", "empty", "error", "offline"].map((s) => (
            <button key={s} type="button" aria-pressed={view === s} onClick={() => { setRefreshing(false); setView(s); }} className="nt-focus px-3" style={{ minHeight: 44, borderRadius: 9999, textDecoration: "underline", textUnderlineOffset: 3, fontWeight: view === s ? 700 : 400, color: view === s ? ink : muted }}>
              {s}
            </button>
          ))}
        </div>

        <footer className="mt-8 flex items-start gap-3 p-4" style={{ background: tint, borderRadius: brand.radius }}>
          <AlertCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: ink }} />
          <p className="text-sm" style={{ lineHeight: 1.6, color: ink }}>
            <strong>This notepad is for personal notes.</strong> Please don’t store sensitive utility or customer data in it, such as meter, billing or grid information.
          </p>
        </footer>
      </div>
    </div>
  );
}
