"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChevronDown, FaBars, FaTimes, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import Logo from "@/components/common/Logo";
import { navItems } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { isActive } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);
  const closeAll = () => { setMenuOpen(false); setOpenDrop(null); };

  return (
    <>
      <div className="th-topbar-inner">
        <a className="th-topbar-phone" href={`tel:${siteConfig.phones[0]}`}>
          <FaPhoneAlt />
          <span>{siteConfig.phones[0]}</span>
        </a>

        <a className="th-topbar-email" href={`mailto:${siteConfig.email}`}>
          <FaEnvelope />
          <span>{siteConfig.email}</span>
        </a>

        <span className="th-topbar-location">
          <FaMapMarkerAlt />
          {siteConfig.city}, Tamil Nadu
        </span>
      </div>
      <header className="navbar th-navbar">
        <div className="navbar-inner th-navbar-inner">
          <Logo />
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main">
            <ul>
              {navItems.map((item) => {
                const hasKids = !!item.children;
                const active = item.href ? isActive(pathname, item.href) : item.children.some((c) => isActive(pathname, c.href));
                const dropOpen = openDrop === item.label;
                return (
                  <li key={item.label} className={`nav-item ${hasKids ? "has-drop" : ""} ${dropOpen ? "drop-open" : ""}`}>
                    {hasKids ? (
                      <button className={`nav-link ${active ? "active" : ""}`} aria-expanded={dropOpen} onClick={() => setOpenDrop(dropOpen ? null : item.label)}>
                        {item.label} <FaChevronDown className="chev" />
                      </button>
                    ) : (
                      <Link href={item.href} className={`nav-link ${active ? "active" : ""}`} onClick={closeAll}>{item.label}</Link>
                    )}
                    {hasKids && <ul className="dropdown">{item.children.map((c) => <li key={c.href}><Link href={c.href} onClick={closeAll}>{c.label}</Link></li>)}</ul>}
                  </li>
                );
              })}
            </ul>
          </nav>

        </div>
      </header>
    </>
  );
}
