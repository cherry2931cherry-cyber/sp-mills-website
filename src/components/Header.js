"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "./AuthProvider";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleLogout() {
    try {
      await logout();
      closeMenu();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  return (
    <header className="site-header">
      <Link className="brand" href="/#home" aria-label="Sri Satyanarayana Mill home" onClick={closeMenu}>
        <span className="brand-mark">SSM</span>
        <span className="brand-name">
          SRI SATYANARAYANA <b>MILL</b>
          <small>TAMARIND SEED PROCESSING &amp; SUPPLY</small>
        </span>
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link href="/#home" onClick={closeMenu}>Home</Link>
        <Link href="/#about" onClick={closeMenu}>About</Link>
        <Link href="/#products" onClick={closeMenu}>Products</Link>
        <Link href="/#process" onClick={closeMenu}>Our Process</Link>
        <Link href="/#contact" className="nav-cta" onClick={closeMenu}>Enquire Now</Link>
        {user ? (
          <>
            <Link href="/account" className="nav-cta" onClick={closeMenu}>
              My Account
            </Link>
            <button type="button" className="nav-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link href="/login" className="nav-cta" onClick={closeMenu}>
            Customer Login
          </Link>
        )}
      </nav>
    </header>
  );
}
