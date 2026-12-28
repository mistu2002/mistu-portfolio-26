"use client";

import { moveDial } from "@/lib/work-dial";
import { goToHash, useHash } from "@/lib/use-hash";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { linkedin } from "@/components/home/contact-links";
import { PaperDrawer } from "@/components/ui/paper-drawer";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hash = useHash();
  const current = pathname === "/" ? `/${hash}` : pathname;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  // At home nothing scrolls: links open a drawer or turn the dial instead.
  const handleClick = (e: React.MouseEvent, href: string) => {
    if (pathname !== "/") return;
    e.preventDefault();
    goToHash(href.slice(1));
    if (href === "/") moveDial("first");
    if (href === "/#projects") moveDial("work");
  };

  const handleMenuClick = (e: React.MouseEvent, href: string) => {
    setMobileMenuOpen(false);
    handleClick(e, href);
  };

  if (pathname?.startsWith("/studio")) return null;

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: -100 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
      >
        <div className="pointer-events-auto paper-strip px-3 py-2 flex items-center gap-2 md:gap-4">
          
          <Link href="/" onClick={(e) => handleClick(e, "/")} className="flex items-center gap-2 pl-4 pr-2">
            <span className="nav-logo" role="img" aria-label="Mistu, home" />
          </Link>

          <nav className="hidden md:flex items-center gap-1 px-1">
            {navLinks.map((link) => {
              const isActive = current === link.href;
              return(
              <Link 
                key={link.href} 
                href={link.href} 
                onClick={(e) => handleClick(e, link.href)}
                className="relative px-4 py-2 text-sm font-medium transition-colors hover:text-sea"
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="nav-brushstroke"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            )})}
          </nav>

          <div className="flex items-center gap-2 pr-2">
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="hidden md:block px-3">
              <span className="gouache-button gouache-button-small">Let&apos;s Talk</span>
            </a>
            
            <button
              className="md:hidden p-3 rounded-full hover:bg-secondary transition-colors"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <PaperDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} label="Menu">
        <nav className="flex min-h-full flex-col items-start justify-center gap-5">
          <span className="nav-logo mb-6 ml-5 origin-left scale-150" aria-hidden />
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={(e) => handleMenuClick(e, link.href)} className="ink menu-link">
              {current === link.href && <span className="nav-brushstroke" />}
              {link.label}
            </Link>
          ))}
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="gouache-button ml-5 mt-8">
            Let&apos;s Talk
          </a>
        </nav>
      </PaperDrawer>
    </>
  );
}
