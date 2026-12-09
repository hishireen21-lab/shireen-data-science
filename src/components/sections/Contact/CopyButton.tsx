"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import s from "./Contact.module.scss";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  }

  return (
    <button
      type="button"
      className={`${s.copyBtn} ${copied ? s.copied : ""}`}
      onClick={handleCopy}
      aria-label={copied ? `${label} — copied` : label}
      title={copied ? "Copied!" : label}
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
