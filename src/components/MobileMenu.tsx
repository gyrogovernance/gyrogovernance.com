'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from "react-dom";
import Link from "next/link";
import GitHubIcon from "@/components/icons/GitHubIcon";
import { LiquidGlassCard } from "@/components/LiquidGlassCard";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const scrollYRef = useRef(0);
  const scrollXRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Prevent body scroll when menu is open
  useEffect(() => {
    const currentScrollY = window.scrollY;
    const currentScrollX = window.scrollX;
    const preventScroll = (event: Event) => event.preventDefault();

    if (isOpen) {
      scrollYRef.current = currentScrollY;
      scrollXRef.current = currentScrollX;
      document.documentElement.style.overflowX = "hidden";
      document.body.style.overflowX = "hidden";
      document.addEventListener("wheel", preventScroll, { passive: false });
      document.addEventListener("touchmove", preventScroll, { passive: false });
      document.addEventListener("keydown", preventScroll);
    } else {
      window.scrollTo(scrollXRef.current, scrollYRef.current);
    }

    return () => {
      document.removeEventListener("wheel", preventScroll);
      document.removeEventListener("touchmove", preventScroll);
      document.removeEventListener("keydown", preventScroll);
      document.documentElement.style.overflowX = "";
      document.body.style.overflowX = "";
      window.scrollTo(scrollXRef.current, scrollYRef.current);
    };
  }, [isOpen]);

  const menuContent = (
    <>
      {/* Mobile Menu Overlay with blur */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[1100] md:hidden safari-backdrop-layer"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-20 inset-x-0 px-4 z-[1101] md:hidden transition-all duration-300 ease-in-out transform ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <LiquidGlassCard
          className="glass-card glass-card-translucent p-1 w-full"
          intensity="subtle"
          blur={22}
          saturation={145}
          luminosity={108}
          shadowIntensity={0.14}
        >
          <nav className="flex flex-col py-2" role="navigation" aria-label="Mobile navigation">
            <Link
              href="/"
              className="mobile-nav-link text-foreground hover:text-classic-blue hover:bg-classic-blue/10 px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus:bg-classic-blue/10"
              aria-label="Home page"
              onClick={closeMenu}
            >
              <span className="flex items-center">
                <span className="mr-3 text-xl">🏠</span>
                <span>Home</span>
              </span></Link>
            <Link
              href="/about"
              className="mobile-nav-link text-foreground hover:text-classic-blue hover:bg-classic-blue/10 px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus:bg-classic-blue/10"
              aria-label="About Gyro Governance"
              onClick={closeMenu}
            >
              <span className="flex items-center">
                <span className="mr-3 text-xl">ℹ️</span>
                <span>About</span>
              </span></Link>

            <p className="px-4 pt-4 pb-1 text-xs font-semibold text-foreground-tertiary">
              Programs
            </p>
            <Link
              href="/air-office"
              className="mobile-nav-link text-foreground hover:text-classic-blue hover:bg-classic-blue/10 px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus:bg-classic-blue/10"
              aria-label="AIR Office program"
              onClick={closeMenu}
            >
              <span className="flex items-center">
                <span className="mr-3 text-xl">🖥️</span>
                <span>AIR Office</span>
              </span></Link>
            <Link
              href="/exodus"
              className="mobile-nav-link text-foreground hover:text-classic-blue hover:bg-classic-blue/10 px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus:bg-classic-blue/10"
              aria-label="Exodus program"
              onClick={closeMenu}
            >
              <span className="flex items-center">
                <span className="mr-3 text-xl">🌍</span>
                <span>Exodus</span>
              </span></Link>

            <div className="mx-4 my-2 border-t border-border/50"></div>

            <Link
              href="/articles"
              className="mobile-nav-link text-foreground hover:text-classic-blue hover:bg-classic-blue/10 px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus:bg-classic-blue/10"
              aria-label="Articles"
              onClick={closeMenu}
            >
              <span className="flex items-center">
                <span className="mr-3 text-xl">📚</span>
                <span>Articles</span>
              </span></Link>
            <Link
              href="/docs"
              className="mobile-nav-link text-foreground hover:text-classic-blue hover:bg-classic-blue/10 px-4 py-3 text-base font-medium transition-all duration-200 focus:outline-none focus:bg-classic-blue/10"
              aria-label="Documentation"
              onClick={closeMenu}
            >
              <span className="flex items-center">
                <span className="mr-3 text-xl">📖</span>
                <span>Docs</span>
              </span></Link>

            <div className="mx-4 my-2 border-t border-border/50"></div>
            
            <a
              href="https://github.com/gyrogovernance"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mx-4 my-2"
              aria-label="Visit Gyro Governance GitHub organization (opens in new tab)"
              onClick={closeMenu}
            >
              <GitHubIcon className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </nav>
        </LiquidGlassCard>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-foreground-secondary hover:text-classic-blue hover:bg-classic-blue/10 transition-colors duration-200 relative z-[1020] focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
        aria-label="Toggle mobile menu"
        aria-expanded={isOpen}
        onClick={toggleMenu}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Portal renders overlay and menu at body level */}
      {mounted && createPortal(menuContent, document.body)}
    </>
  );
}