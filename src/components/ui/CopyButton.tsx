"use client";

import { useState } from "react";

interface Props {
  label: string;
  getText: () => string;
  className?: string;
}

export default function CopyButton({ label, getText, className = "text-link" }: Props) {
  const [result, setResult] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(getText());
      setResult("Copied");
    } catch {
      setResult("Copying is blocked here. Select the text to copy it.");
    }
    setTimeout(() => setResult(""), 4000);
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-x-4">
      <button type="button" onClick={copy} className={className}>{label}</button>
      <span role="status" className="text-base">{result}</span>
    </span>
  );
}
