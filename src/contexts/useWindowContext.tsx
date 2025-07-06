"use client";
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

// Define breakpoints
const BREAKPOINTS = {
  mobile: 480,
  largeMobile: 600,
  tablet: 900,
  laptop: 1200,
  largeScreen: 1536,
};

interface WindowContextType {
  width: number;
  scrollY: number;
  isMobile: boolean;
  isLargeMobile: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  isLargeScreen: boolean;
}

const WindowContext = createContext<WindowContextType | undefined>(undefined);

export const WindowProvider = ({ children }: { children: ReactNode }) => {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 0);
  const [scrollY, setScrollY] = useState(typeof window !== "undefined" ? window.scrollY : 0);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }
    function handleScroll() {
      setScrollY(window.scrollY);
    }
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    // Initial set
    handleResize();
    handleScroll();
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const value: WindowContextType = {
    width,
    scrollY,
    isMobile: width <= BREAKPOINTS.mobile,
    isLargeMobile: width > BREAKPOINTS.mobile && width <= BREAKPOINTS.largeMobile,
    isTablet: width > BREAKPOINTS.largeMobile && width <= BREAKPOINTS.tablet,
    isLaptop: width > BREAKPOINTS.tablet && width <= BREAKPOINTS.laptop,
    isLargeScreen: width > BREAKPOINTS.laptop,
  };

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
};

export function useWindowContext() {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error("useWindowContext must be used within a WindowProvider");
  }
  return context;
}
