"use client";

import { useEffect } from "react";
import { btnOutline, btnPrimary } from "../ui";

/** Warns before leaving the page with unsaved changes. */
export function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
}

/** Sticky footer bar with the page's save state and actions. */
export function SaveBar({
  dirty,
  saving,
  message,
  error,
  onSave,
  onDiscard,
  saveLabel = "Save changes",
}: {
  dirty: boolean;
  saving: boolean;
  message?: string | null;
  error?: string | null;
  onSave: () => void;
  onDiscard?: () => void;
  saveLabel?: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-5 py-3.5 md:px-8">
        <p role="status" aria-live="polite" className={`mr-auto text-[14px] ${error ? "text-brick" : "text-ink-2"}`}>
          {error ?? (saving ? "Saving…" : dirty ? "You have unsaved changes." : (message ?? "All changes saved."))}
        </p>
        {onDiscard ? (
          <button type="button" onClick={onDiscard} disabled={!dirty || saving} className={btnOutline}>
            Discard
          </button>
        ) : null}
        <button type="button" onClick={onSave} disabled={!dirty || saving} className={btnPrimary}>
          {saving ? "Saving…" : saveLabel}
        </button>
      </div>
    </div>
  );
}
