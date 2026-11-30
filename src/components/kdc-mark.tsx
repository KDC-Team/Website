import { KDC_C_ARMS, KDC_C_LENS, KDC_D, KDC_K, KDC_VIEWBOX } from "@/content/kdc-letterforms";

/** The KDC logo as a vector. `mono` draws it in the current text colour. */
export function KdcMark({ mono = false, className = "" }: { mono?: boolean; className?: string }) {
  const blue = mono ? "currentColor" : "var(--kdc-blue)";
  const green = mono ? "currentColor" : "var(--kdc-green)";
  return (
    <svg
      viewBox={`${KDC_VIEWBOX.x} ${KDC_VIEWBOX.y} ${KDC_VIEWBOX.w} ${KDC_VIEWBOX.h}`}
      className={className}
      aria-hidden
    >
      <path fill={blue} d={KDC_K} />
      <path fill={blue} d={KDC_C_ARMS} />
      <path fill={blue} d={KDC_C_LENS} />
      <path fill={green} fillRule="evenodd" d={KDC_D} />
    </svg>
  );
}
