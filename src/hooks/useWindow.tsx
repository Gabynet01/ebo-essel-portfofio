"use client";
import { BREAKPOINTS } from "@/constants/global";
import { useComputed, useSignal } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { useEffect } from "react";
import { useEventListener, useWindowSize } from "usehooks-ts";

export default function useWindow() {
  useSignals();
  const { width: windowWidth } = useWindowSize();
  const width = useSignal(windowWidth);
  const _scrollY = useSignal(0);
  const scrollY = useComputed(() => _scrollY.value);
  const isMobile = useComputed(() => width.value < BREAKPOINTS.largeMobile);
  const isLargeMobileOnly = useComputed(
    () => width.value >= BREAKPOINTS.largeMobile && width.value < BREAKPOINTS.tablet
  );
  const isLargeMobile = useComputed(() => width.value < BREAKPOINTS.tablet);
  const isTabletOnly = useComputed(() => width.value >= BREAKPOINTS.tablet && width.value < BREAKPOINTS.laptop);
  const isTablet = useComputed(() => width.value < BREAKPOINTS.laptop);
  const isLaptopOnly = useComputed(() => width.value >= BREAKPOINTS.laptop && width.value < BREAKPOINTS.largeScreen);
  const isLaptop = useComputed(() => width.value < BREAKPOINTS.largeScreen);
  const isLargeScreen = useComputed(() => width.value > BREAKPOINTS.largeScreen);

  useEventListener("scroll", () => {
    _scrollY.value = window.scrollY;
  });

  useEffect(() => {
    width.value = windowWidth;
  }, [windowWidth, width]);

  const windowState = useComputed(() => ({
    width,
    scrollY,
    isMobile,
    isLargeMobile,
    isLargeMobileOnly,
    isTablet,
    isTabletOnly,
    isLaptop,
    isLaptopOnly,
    isLargeScreen,
  }));

  return windowState.value;
}
