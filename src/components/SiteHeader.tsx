"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mapLinks, navigation, primaryCta, secondaryCta, siteConfig, telHref, type NavItem } from "@/config/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  const hrefs = [item.href, ...(item.children?.map((c) => c.href) ?? [])];
  return hrefs.some((h) => pathname === h || pathname.startsWith(`${h}/`));
}

export function SiteHeader() {
  const pathname = usePathname();
  const { contact, address } = siteConfig;
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  // Set when a menu was just opened by mouse hover, so the following click doesn't immediately close it.
  const hoverOpened = useRef<string | null>(null);

  // Close menus after navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenMenu(null);
  }

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Dropdowns close on Escape (focus returns to their button) and on outside clicks.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const btn = navRef.current?.querySelector<HTMLButtonElement>(`[data-menu="${openMenu}"]`);
        setOpenMenu(null);
        btn?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openMenu]);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__tagline">{siteConfig.legalName}</p>
          <ul className="topbar__links" aria-label="Contact">
            {contact.phone && (
              <li>
                <a href={telHref(contact.phone)}>
                  <Icon name="phone" size={13} /> {contact.phone}
                </a>
              </li>
            )}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" size={13} /> {contact.email}
                </a>
              </li>
            )}
            {address && (
              <li>
                <a href={mapLinks(address).view} target="_blank" rel="noopener noreferrer">
                  <Icon name="pin" size={13} /> Kasarwadi, Pune<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
            <li className="topbar__cta">
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container site-header__inner">
        <Logo priority />

        <nav className="primary-nav" aria-label="Main" ref={navRef}>
          <ul>
            {navigation.map((item) => {
              const active = isActive(pathname, item);
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const menuId = `menu-${item.label.toLowerCase()}`;
              const expanded = openMenu === item.label;
              return (
                <li
                  key={item.href}
                  className="has-menu"
                  // Hover opens the menu for mouse users only; touch and keyboard use the button.
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    hoverOpened.current = item.label;
                    setOpenMenu(item.label);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    hoverOpened.current = null;
                    setOpenMenu((m) => (m === item.label ? null : m));
                  }}
                >
                  <button
                    type="button"
                    className={`menu-trigger${active ? " is-active" : ""}`}
                    aria-expanded={expanded}
                    aria-controls={menuId}
                    data-menu={item.label}
                    onClick={() => {
                      if (hoverOpened.current === item.label) {
                        hoverOpened.current = null;
                        setOpenMenu(item.label);
                        return;
                      }
                      setOpenMenu(expanded ? null : item.label);
                    }}
                  >
                    {item.label}
                    <Icon name="chevron" size={14} className="menu-trigger__chevron" />
                  </button>
                  <div id={menuId} className="dropdown" hidden={!expanded}>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                            onClick={() => setOpenMenu(null)}
                          >
                            <span className="dropdown__label">{child.label}</span>
                            {child.description && <span className="dropdown__desc">{child.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href={primaryCta.href} className="btn btn--primary header-cta">
            {primaryCta.label}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className="mobile-nav" aria-label="Main (mobile)" hidden={!open}>
        <div className="container">
          <ul>
            {navigation.map((item) =>
              item.children ? (
                <li key={item.href} className="mobile-nav__group">
                  <span className="mobile-nav__group-label">{item.label}</span>
                  <ul>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} aria-current={pathname === child.href ? "page" : undefined}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(pathname, item) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="btn-row">
            <Link href={primaryCta.href} className="btn btn--primary">
              {primaryCta.label}
            </Link>
            <Link href={secondaryCta.href} className="btn">
              {secondaryCta.label}
            </Link>
          </div>
          <ul className="mobile-nav__contact">
            {contact.phone && (
              <li>
                <a href={telHref(contact.phone)}>
                  <Icon name="phone" /> {contact.phone}
                </a>
              </li>
            )}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" /> {contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}
