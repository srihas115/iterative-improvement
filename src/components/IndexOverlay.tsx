"use client";

import React, { useEffect } from "react";
import { X, ArrowUpRight, ExternalLink, Compass } from "lucide-react";
import {
  THEMES,
  NODES,
  IMAGE_CREDITS,
  type VisionNode,
} from "../data/constellation";

interface IndexOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectNode: (node: VisionNode) => void;
}

export function IndexOverlay({
  open,
  onClose,
  onSelectNode,
}: IndexOverlayProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const quotes = NODES.filter(
    (n) =>
      n.id === "quote-compound" ||
      n.id === "quote-complacency" ||
      n.id === "quote-only-way-up" ||
      n.id === "quote-quality"
  );

  const artists = NODES.filter((n) => n.id.startsWith("artist-"));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121619]/86 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Vision board index and image credits"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="subtle-scroll relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[16px] border border-[#53616E]/45 bg-[#171C22] text-[#E1E8EF] shadow-[0_28px_80px_rgba(0,0,0,0.72)]">
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#53616E]/35 bg-[#171C22]/96 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <img
              src="/images/uiuc-block-i.svg"
              alt="UIUC Block I"
              className="h-6 w-auto"
            />
            <div>
              <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#E1E8EF]">
                Iterative Improvement — 2027 Index
              </h2>
              <p className="text-xs text-[#8E9BA8]">
                Turning 20 · Spring 2027 UIUC Transfer · Statistics &amp; Computer Science
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#53616E]/45 text-[#E1E8EF]/85 transition hover:border-[#559CFF] hover:text-[#559CFF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 px-6 py-6 sm:px-8">
          {/* Four Core Philosophies */}
          <section aria-labelledby="index-quotes">
            <h3
              id="index-quotes"
              className="mb-4 font-mono-math text-[11px] uppercase tracking-[0.2em] text-[#559CFF]"
            >
              Core Philosophies
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {quotes.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    onSelectNode(q);
                    onClose();
                  }}
                  className="group flex flex-col items-start rounded-[12px] border border-[#53616E]/35 bg-[#252D35]/45 p-4 text-left transition hover:border-[#FF5F05]/70 hover:bg-[#252D35]/75"
                >
                  <span className="font-serif-editorial text-2xl italic text-[#E1E8EF]">
                    “{q.title.replace(/^“|”$/g, "")}”
                  </span>
                  <span className="mt-1.5 text-xs leading-relaxed text-[#8E9BA8]">
                    {q.subtitle}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 font-mono-math text-[10px] uppercase tracking-[0.14em] text-[#559CFF] group-hover:text-[#FF5F05]">
                    Locate on board <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Soundtrack / Top 3 Artists */}
          <section aria-labelledby="index-artists">
            <h3
              id="index-artists"
              className="mb-3 font-mono-math text-[11px] uppercase tracking-[0.2em] text-[#559CFF]"
            >
              Soundtrack — Top 3 Artists
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {artists.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    onSelectNode(a);
                    onClose();
                  }}
                  className="group flex items-center gap-3 rounded-[12px] border border-[#53616E]/35 bg-[#121619]/75 p-2.5 text-left transition hover:border-[#559CFF]"
                >
                  {a.image && (
                    <img
                      src={a.image}
                      alt={a.imageAlt ?? a.title}
                      className="h-12 w-12 shrink-0 rounded-[8px] object-cover object-top"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-medium text-[#E1E8EF]">
                      {a.title}
                    </div>
                    <div className="truncate font-mono-math text-[9.5px] text-[#8E9BA8]">
                      {a.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* All 8 Themes */}
          <section aria-labelledby="index-themes">
            <h3
              id="index-themes"
              className="mb-4 font-mono-math text-[11px] uppercase tracking-[0.2em] text-[#559CFF]"
            >
              Themes &amp; Intentions
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {THEMES.map((theme) => {
                const themeNodes = NODES.filter((n) => n.theme === theme.id);
                return (
                  <div
                    key={theme.id}
                    className="rounded-[12px] border border-[#53616E]/30 bg-[#121619]/70 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 font-display text-base font-semibold text-[#E1E8EF]">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: theme.accent }}
                        />
                        {theme.label}
                      </h4>
                      {themeNodes[0] && (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectNode(themeNodes[0]);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 font-mono-math text-[10px] text-[#8E9BA8] transition hover:text-[#559CFF]"
                        >
                          <Compass className="h-3 w-3" /> View
                        </button>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#8E9BA8]">
                      {theme.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[#E1E8EF]/90">
                      {theme.goals.map((g, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF5F05]" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Image Sources & Licensing */}
          <section aria-labelledby="index-credits">
            <h3
              id="index-credits"
              className="mb-3 font-mono-math text-[11px] uppercase tracking-[0.2em] text-[#559CFF]"
            >
              Image Sources &amp; Licenses (Stored Locally)
            </h3>
            <p className="mb-4 text-xs text-[#8E9BA8]">
              Every visual asset is stored locally in{" "}
              <code className="font-mono-math text-[#E1E8EF]/90">/public/images/</code>{" "}
              so nothing breaks externally. No unauthorized personal or random
              family photos are included.
            </p>
            <div className="divide-y divide-[#53616E]/25 rounded-[12px] border border-[#53616E]/30 bg-[#121619]/75">
              {IMAGE_CREDITS.map((c) => (
                <div
                  key={c.key}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-medium text-[#E1E8EF]">{c.title}</span>
                    <span className="ml-2 text-[#8E9BA8]">— {c.artist}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono-math text-[10px]">
                    <span className="text-[#559CFF]">{c.license}</span>
                    {c.sourceUrl && (
                      <a
                        href={c.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#8E9BA8] transition hover:text-[#E1E8EF]"
                      >
                        Source <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
