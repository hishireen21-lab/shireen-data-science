"use client";

import { Check, Link2, Printer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import s from "./Contact.module.scss";

export function ContactUtilities() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  }

  return (
    <>
      <button
        type="button"
        className={`${s.utilityBtn} ${copied ? s.copied : ""}`}
        onClick={handleCopyLink}
        aria-label={copied ? "Portfolio link copied" : "Copy portfolio link"}
      >
        {copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
        <span>{copied ? "Link Copied" : "Copy Link"}</span>
      </button>

      <button
        type="button"
        className={s.utilityBtn}
        onClick={() => window.print()}
        aria-label="Print portfolio summary"
      >
        <Printer size={15} aria-hidden="true" />
        <span>Print Summary</span>
      </button>
    </>
  );
}
