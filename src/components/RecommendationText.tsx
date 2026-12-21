"use client";
// A client component because "Read more" opens and closes.

import { useState } from "react";

type Props = {
  paragraphs: string[];
  preview?: number; // how many paragraphs show before "Read more"
};

export function RecommendationText({ paragraphs, preview = 2 }: Props) {
  const [open, setOpen] = useState(false);
  const shown = open ? paragraphs : paragraphs.slice(0, preview);
  const hasMore = paragraphs.length > preview;

  return (
    <div className="mt-5 border-t border-border pt-5">
      <div className="space-y-4 leading-relaxed text-muted">
        {shown.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
      {hasMore && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-3 font-semibold text-primary hover:underline"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
