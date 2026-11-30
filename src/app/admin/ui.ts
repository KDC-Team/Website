/** Shared class names for the admin portal, so every screen looks the same. */

export const btn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";
export const btnPrimary = `${btn} bg-ink text-paper hover:bg-accent`;
export const btnOutline = `${btn} border border-ink/20 bg-surface text-ink hover:border-ink`;
export const btnDanger = `${btn} border border-brick/40 bg-surface text-brick hover:bg-brick hover:text-white`;
export const btnSmall =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-line bg-surface px-3 text-[14px] text-ink-2 transition-colors hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-35";

export const input =
  "block w-full rounded-[6px] border border-line bg-surface px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-accent focus:ring-2 focus:ring-accent/15";
export const label = "mb-1.5 block text-[14px] font-medium text-ink";
export const hint = "mt-1.5 text-[13px] text-ink-3";
export const card = "rounded-[8px] border border-line bg-surface";
