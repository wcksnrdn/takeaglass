"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";
import { site } from "@/config/site";

const command = `npm i ${site.npm.react}`;

export function InstallChip() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard can be blocked; the command is still visible to copy by hand
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : `Copy install command: ${command}`}
      className="group inline-flex h-11 items-center gap-3 rounded-full border border-line pr-4 pl-5 font-mono text-[13px] text-muted transition-colors hover:border-white/20 hover:text-foreground"
    >
      <span>
        <span className="text-subtle select-none">$ </span>
        {command}
      </span>
      {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} className="opacity-60 group-hover:opacity-100" />}
    </button>
  );
}
