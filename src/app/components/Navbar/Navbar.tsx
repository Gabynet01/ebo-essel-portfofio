"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Magnet from "@/components/Magnet/Magnet";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { useElementSize } from "@/hooks/useElementSize";
import { useWindowContext } from "@/contexts/useWindowContext";
import { Logo } from "@/components/Logo/Logo";
import { CloseBtn } from "@/components/CloseBtn/CloseBtn";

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
            "flex items-center space-x-2 text-lg font-medium text-[var(--text-primary-main)]",
            "bg-[#00005c] !p-4 rounded-full"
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
              "bg-black flex flex-col max-w-[540px] z-1",
              containerWidth < 540 && "w-full",
              containerWidth > 540 && containerWidth < 680 && "w-[70%]",
              containerWidth > 680 && containerWidth < 1024 && "w-[50%]",
              containerWidth > 1024 && "w-[40%]"
            )}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ type: "spring", bounce: 0.25 }}
            style={{ transformOrigin: "right" }}
          >
            <div className="flex items-center justify-center">
              <Logo className="!my-6 !mx-auto" />
              <CloseBtn className="!px-6" onPress={() => setIsMenuOpen(false)} />
            </div>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "block px-4 py-2 hover:bg-[var(--bg-gradient-to)]/10 transition-colors",
                  pathname === item.path
                    ? "text-[var(--text-primary-accent)] font-medium"
                    : "text-[var(--text-primary-main)]",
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
    <div className="flex items-center justify-between h-16">
      <Logo />
      <div className="flex items-center gap-8">
        {NAV_ITEMS.map((item) =>
          pathname !== item.path ? (
            <Link
              key={item.path}
              href={item.path}
              className="text-[var(--text-primary-main)] hover:text-[var(--text-primary-accent)] transition-colors"
            >
              <Magnet padding={5} magnetStrength={1}>
                {item.label}
              </Magnet>
            </Link>
          ) : null
        )}
      </div>
    </div>
  );
}

function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navbarContainerRef = useRef<HTMLDivElement>(null);
  const { width: containerWidth } = useElementSize(navbarContainerRef);
  const { isMobile, scrollY } = useWindowContext();
  const [miniView, setMiniView] = useState(false);

  const displayMenu = isMobile || miniView;

  useEffect(() => {
    if (!isMobile && !miniView) {
      setIsMenuOpen(false);
    }
  }, [isMobile, miniView]);

  useEffect(() => {
    const isPastThreshold = scrollY > window.innerHeight * 0.6;
    if (isPastThreshold) {
      setMiniView(true);
    } else {
      setMiniView(false);
    }
  }, [scrollY]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full">
      <div
        className={cn("navbar-container", !displayMenu ? "!px-8" : "flex items-center justify-end !px-8 h-16")}
        ref={navbarContainerRef}
      >
        {displayMenu ? (
          <NavbarMobile
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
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
