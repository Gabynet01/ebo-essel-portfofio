"use client";
import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Magnet from "@/components/Magnet/Magnet";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { useElementSize } from "@/hooks/useElementSize";
import { Logo } from "@/components/Logo/Logo";
import { CloseBtn } from "@/components/CloseBtn/CloseBtn";
import { BREAKPOINTS, MAX_WIDTH } from "@/constants/global";
import useWindow from "@/hooks/useWindow";
import { useSignals } from "@preact/signals-react/runtime";
import { useComputed, useSignal } from "@preact/signals-react";

const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/contact", label: "Contact" },
];

function NavbarMobile({
  isMenuOpen,
  setIsMenuOpen,
  containerWidth,
  pathname,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  containerWidth: number;
  pathname: string;
}) {
  return (
    <>
      <Magnet padding={5} magnetStrength={1}>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={cn(
            "flex items-center space-x-2 text-lg font-medium text-[var(--text-primary-accent)]",
            "bg-[var(--bg-primary-accent)] !p-4 rounded-full"
          )}
        >
          <Menu />
        </button>
      </Magnet>
      {isMenuOpen ? (
        <motion.div
          className="absolute top-0 left-0 right-0 h-screen flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            className="absolute size-full bg-black/10 backdrop-blur-md"
            onClick={() => setIsMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className={cn(
              "bg-[var(--bg-primary-accent)] flex flex-col max-w-[540px] z-1",
              containerWidth < BREAKPOINTS.mobile && "w-full",
              containerWidth > BREAKPOINTS.mobile &&
                containerWidth <= BREAKPOINTS.largeMobile &&
                "w-[70%]",
              containerWidth > BREAKPOINTS.largeMobile &&
                containerWidth <= BREAKPOINTS.laptop &&
                "w-[50%]",
              containerWidth > BREAKPOINTS.laptop && "w-[40%]"
            )}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ type: "spring", bounce: 0.25 }}
            style={{ transformOrigin: "right" }}
          >
            <div className="flex items-center justify-center">
              <Logo className="!my-6 !mx-auto text-[var(--text-primary-accent)" />
              <CloseBtn
                className="!px-6 !text-[var(--text-primary-accent)"
                onPress={() => setIsMenuOpen(false)}
              />
            </div>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "block px-4 py-2 hover:bg-[var(--bg-gradient-to)]/10 transition-colors",
                  pathname === item.path
                    ? "text-[var(--text-primary-accent)] font-medium"
                    : "text-[var(--text-primary-accent)]",
                  "!py-4 !px-6"
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        </motion.div>
      ) : null}
    </>
  );
}

function NavbarDesktop({ pathname }: { pathname: string }) {
  return (
    <div className="w-full">
      <div
        className="!mx-auto flex items-center justify-between h-16"
        style={{ maxWidth: MAX_WIDTH }}
      >
        <Logo
          className={cn(
            pathname === "/" &&
              "text-[var(--text-primary-accent)] hover:text-[var(--text-primary-main)]"
          )}
        />
        <div className="flex items-center gap-8">
          {NAV_ITEMS.map((item) =>
            pathname !== item.path ? (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "transition-colors",
                  "text-[var(--text-primary-main)] hover:text-[var(--text-primary-accent)]",
                  pathname === "/" &&
                    "text-[var(--text-primary-accent)] hover:text-[var(--text-primary-main)]"
                )}
              >
                <Magnet padding={5} magnetStrength={4}>
                  {item.label}
                </Magnet>
              </Link>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  useSignals();
  const { isMobile, scrollY } = useWindow();
  const pathname = usePathname();
  const navbarContainerRef = useRef<HTMLDivElement>(null);
  const { width: containerWidth } = useElementSize(navbarContainerRef);
  const miniView = useComputed(
    () =>
      scrollY.value >
      (typeof window !== "undefined" ? window.innerHeight : 0) * 0.6
  );
  const isMenuOpen = useSignal(false);
  const displayMenu = useComputed(() => isMobile.value || miniView.value);

  useEffect(() => {
    if (!isMobile.value && !miniView.value) {
      isMenuOpen.value = false;
    }
  }, [isMobile, miniView, isMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full">
      <div
        className={cn(
          "navbar-container",
          !displayMenu
            ? "!px-4 md:!px-8"
            : "flex items-center justify-end !px-8 h-16"
        )}
        ref={navbarContainerRef}
      >
        {displayMenu.value ? (
          <NavbarMobile
            isMenuOpen={isMenuOpen.value}
            setIsMenuOpen={(open) => (isMenuOpen.value = open)}
            containerWidth={containerWidth}
            pathname={pathname}
          />
        ) : (
          <NavbarDesktop pathname={pathname} />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
