"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface CodeBlockProps {
  children: string;
  className?: string;
}

export function CodeBlock({ children, className = "" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const openInNewTab = () => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${children}`;
    window.open(fullUrl, "_blank");
  };

  return (
    <div className={`relative group ${className}`}>
      <div className="flex items-center justify-between bg-muted rounded-lg p-3 border">
        <code className="text-sm font-mono text-foreground flex-1 break-all">
          {children}
        </code>
        <div className="flex gap-2 ml-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={copyToClipboard}
            className="h-8 px-2 text-xs"
          >
            {copied ? "Copied!" : "Copy"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={openInNewTab}
            className="h-8 px-2 text-xs"
          >
            Open
          </Button>
        </div>
      </div>
    </div>
  );
}