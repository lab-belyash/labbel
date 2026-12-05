"use client";

import type { AnimationItem } from "lottie-web";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";

export function BackButton({ className }: { className: string }) {
  const router = useRouter();

  return (
    <button className={className} type="button" onClick={() => router.back()}>
      <ArrowLeft aria-hidden="true" />
      Назад
    </button>
  );
}

export function NotFoundAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: AnimationItem | undefined;
    let disposed = false;

    if (!motion.matches) {
      void import("lottie-web/build/player/lottie_light")
        .then(({ default: lottie }) => {
          if (disposed || motion.matches) return;
          animation = lottie.loadAnimation({
            container,
            renderer: "svg",
            path: "/static/animations/not-found.json",
            autoplay: true,
            loop: false,
          });
        })
        .catch(() => {
          // The 404 message and navigation remain usable without animation.
        });
    }

    const stopWhenReduced = () => {
      if (motion.matches) animation?.destroy();
    };
    motion.addEventListener("change", stopWhenReduced);

    return () => {
      disposed = true;
      motion.removeEventListener("change", stopWhenReduced);
      animation?.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="aspect-video w-full motion-reduce:hidden"
    />
  );
}
