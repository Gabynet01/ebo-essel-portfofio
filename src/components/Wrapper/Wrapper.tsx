"use client";
import React, { useRef, useEffect } from "react";
import { useElementSize } from "@/hooks/useElementSize";
import { signal } from "@preact/signals-react";
import LocomotiveScroll from "locomotive-scroll";
import useIsMounted from "@/hooks/useIsMounted";

export const contentWrapperWidth = signal<number>(0);

export default function Wrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { width } = useElementSize(ref);
  const isMounted = useIsMounted();

  useEffect(() => {
    contentWrapperWidth.value = width;
  }, [width]);

  useEffect(() => {
    if (!ref.current) return;
    contentWrapperWidth.value = ref.current.offsetWidth;
  }, [ref]);

  useEffect(() => {
    if (isMounted) {
      let locoScroll: LocomotiveScroll | null = null;
      (async () => {
        const lScroll = await import("locomotive-scroll");
        locoScroll = new lScroll.default({
          lenisOptions: {
            duration: 2,
          },
        });
      })();

      return () => {
        if (locoScroll) locoScroll.destroy();
      };
    }
  }, [isMounted]);

  return (
    <main className="w-screen min-h-screen flex justify-stretch">
      <div ref={ref} className="flex flex-col gap-24 w-full">
        {children}
      </div>
    </main>
  );
}
