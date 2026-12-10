"use client";
import { useState } from "react";
import { waLink } from "@/lib/booking";

/** Shows the composed WhatsApp message with an Open and a Copy button. */
export function WaOutput({ message }: { message: string | null }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  if (!message) return null;
  return (
    <div className="out on" role="status">
      {message}
      <div className="row">
        <a className="btn" target="_blank" rel="noopener" href={waLink(message)}>Open WhatsApp</a>
        <button className="btn alt" type="button" onClick={async () => {
          try { await navigator.clipboard.writeText(message); setCopied("ok"); } catch { setCopied("fail"); }
        }}>{copied === "ok" ? "Copied" : copied === "fail" ? "Copy failed" : "Copy message"}</button>
      </div>
    </div>
  );
}
