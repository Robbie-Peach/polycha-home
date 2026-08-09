"use client";

import { useState } from "react";

type MediaFrameProps = {
  src: string;
  poster?: string;
  title: string;
  priority?: boolean;
  autoPlay?: boolean;
  controls?: boolean;
};

export function MediaFrame({
  src,
  poster,
  title,
  autoPlay = true,
  controls = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="group relative aspect-video w-full overflow-hidden border border-white/[0.12] bg-white/[0.025] shadow-2xl shadow-black/40">
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(120deg,rgba(236,72,153,0.12),transparent_28%,rgba(34,211,238,0.1)_72%,transparent)] opacity-70" />
      {!hasError ? (
        <video
          className="h-full w-full bg-[#030303] object-contain opacity-90 transition-opacity duration-700 group-hover:opacity-100"
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          muted
          loop
          playsInline
          controls={controls}
          preload="metadata"
          aria-label={`${title} video`}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center px-8 text-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/42">Media placeholder</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/64">
              Add your Jimeng or AI-generated video at <span className="text-white/88">{src}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
