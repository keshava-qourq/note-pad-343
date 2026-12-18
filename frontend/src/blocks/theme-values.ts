import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-sm text-red-600",
    "field": "flex flex-col gap-2",
    "form": "flex flex-col gap-6",
    "input": "rounded-full bg-[var(--brand-bg)] px-5 py-3 text-[var(--brand-fg)] shadow-sm outline-none placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "label": "text-sm text-[var(--brand-fg-muted)]",
    "link": "text-sm text-[var(--brand-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-full",
    "notice": "rounded-3xl bg-[var(--brand-hover)] px-5 py-3 text-sm text-[var(--brand-fg-muted)] text-center",
    "root": "mx-auto w-full max-w-md bg-[var(--brand-surface)] rounded-t-[12rem] rounded-b-3xl shadow-md px-10 pt-24 pb-12 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "sso": "flex flex-col gap-3 mt-6",
    "ssoButton": "rounded-full bg-[var(--brand-bg)] px-6 py-3 text-[var(--brand-fg)] shadow-sm hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "submit": "rounded-full bg-[var(--brand-accent)] px-6 py-3 font-semibold text-[var(--brand-fg)] shadow-sm transition-colors hover:bg-[var(--brand-primary)] hover:text-[var(--brand-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "title": "font-[family-name:var(--brand-font-heading)] italic text-3xl text-center text-[var(--brand-primary)] mb-6"
  },
  "DataForm": {
    "actions": "flex flex-wrap items-center justify-end gap-3 mt-2",
    "checkbox": "h-5 w-5 rounded-full accent-[var(--brand-primary)] cursor-pointer hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "error": "text-sm text-red-600",
    "field": "flex flex-col gap-2",
    "input": "rounded-full bg-[var(--brand-bg)] px-5 py-3 text-[var(--brand-fg)] shadow-sm outline-none placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "label": "text-sm text-[var(--brand-fg-muted)]",
    "notice": "rounded-3xl bg-[var(--brand-hover)] px-5 py-3 text-sm text-[var(--brand-fg-muted)]",
    "root": "w-full bg-[var(--brand-surface)] rounded-3xl shadow-sm p-10 flex flex-col gap-6 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "select": "rounded-full bg-[var(--brand-bg)] px-5 py-3 text-[var(--brand-fg)] shadow-sm outline-none cursor-pointer hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "submit": "rounded-full bg-[var(--brand-accent)] px-6 py-3 font-semibold text-[var(--brand-fg)] shadow-sm transition-colors hover:bg-[var(--brand-primary)] hover:text-[var(--brand-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "textarea": "rounded-3xl bg-[var(--brand-bg)] px-5 py-3 min-h-32 text-[var(--brand-fg)] shadow-sm outline-none placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
  },
  "DataList": {
    "action": "rounded-full bg-[var(--brand-accent)] px-5 py-2 text-sm font-semibold text-[var(--brand-fg)] shadow-sm hover:bg-[var(--brand-primary)] hover:text-[var(--brand-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "badge": "rounded-full bg-[var(--brand-hover)] px-3 py-1 text-xs text-[var(--brand-primary)]",
    "empty": "py-12 text-center italic text-[var(--brand-fg-muted)]",
    "error": "py-6 text-center text-red-600",
    "image": "h-16 w-16 rounded-full object-cover bg-[var(--brand-hover)]",
    "item": "flex items-center gap-5 rounded-3xl bg-[var(--brand-surface)] p-5 shadow-sm cursor-pointer transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "itemMeta": "text-xs text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-sm text-[var(--brand-fg-muted)]",
    "itemTitle": "font-[family-name:var(--brand-font-heading)] italic text-lg text-[var(--brand-primary)]",
    "list": "flex flex-col gap-4",
    "root": "w-full bg-[var(--brand-bg)] rounded-3xl p-8 flex flex-col gap-6 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "search": "rounded-full bg-[var(--brand-surface)] px-5 py-3 text-[var(--brand-fg)] shadow-sm outline-none placeholder:text-[var(--brand-fg-muted)] hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "skeleton": "h-20 w-full animate-pulse rounded-3xl bg-[var(--brand-hover)]"
  },
  "DataTable": {
    "cell": "px-5 py-4 text-[var(--brand-fg)]",
    "empty": "py-12 text-center italic text-[var(--brand-fg-muted)]",
    "error": "py-6 text-center text-red-600",
    "filter": "rounded-full bg-[var(--brand-surface)] px-5 py-3 text-[var(--brand-fg)] shadow-sm cursor-pointer hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "head": "text-[var(--brand-fg-muted)]",
    "headCell": "px-5 py-3 font-[family-name:var(--brand-font-heading)] italic font-medium text-sm",
    "pageButton": "rounded-full bg-[var(--brand-surface)] px-4 py-2 text-[var(--brand-fg)] shadow-sm hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] disabled:opacity-50",
    "pagination": "flex items-center justify-between gap-3 mt-6 text-[var(--brand-fg-muted)]",
    "root": "w-full bg-[var(--brand-bg)] rounded-3xl shadow-sm p-8 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "row": "bg-[var(--brand-surface)] cursor-pointer transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "search": "flex-1 min-w-[12rem] rounded-full bg-[var(--brand-surface)] px-5 py-3 text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] shadow-sm outline-none hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "skeleton": "h-12 w-full animate-pulse rounded-full bg-[var(--brand-hover)]",
    "table": "w-full border-separate border-spacing-y-2 text-left",
    "toolbar": "flex flex-wrap items-center gap-4 mb-6"
  }
};
