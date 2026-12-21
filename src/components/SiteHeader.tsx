"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mapLinks, navigation, phoneNumbers, primaryCta, siteConfig, telHref, type NavItem } from "@/config/site";
import { Icon } from "./Icon";
import { openLeadForm } from "./LeadDialog";
import { Logo } from "./Logo";

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  const hrefs = [item.href, ...(item.children?.map((c) => c.href) ?? [])];
  return hrefs.some((h) => pathname === h || pathname.startsWith(`${h}/`));
}

/**
 * Site header.
 * - Desktop (≥1240px): contact strip, logo, one row of links, a Solutions
 *   mega-menu, and two actions (Contact Us, primary CTA).
 * - Mobile/tablet: logo, call button and menu button; the menu opens a
 *   slide-in drawer with an expandable Solutions group, actions and contacts.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { contact, address } = siteConfig;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  // Set when a menu was just opened by mouse hover, so the following click doesn't immediately close it.
  const hoverOpened = useRef<string | null>(null);

  // Close everything after navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setDrawerOpen(false);
    setOpenMenu(null);
  }

  // Header shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer: lock page scroll, focus the first control, keep Tab inside, Escape closes.
  useEffect(() => {
    if (!drawerOpen) return;
    const toggle = toggleRef.current;
    const drawer = drawerRef.current;
    document.body.classList.add("drawer-open");
    drawer?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        toggle?.focus();
        return;
      }
      if (e.key !== "Tab" || !drawer) return;
      const items = [...drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("drawer-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  // Desktop dropdowns close on Escape (focus returns to their button) and on outside clicks.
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

  const closeDrawer = () => {
    setDrawerOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <header className={`hdr${scrolled ? " hdr--scrolled" : ""}`}>
      {/* Contact strip (desktop and tablet) */}
      <div className="hdr-strip">
        <div className="container hdr-strip__inner">
          <p className="hdr-strip__note">Pharmaceutical distribution &amp; healthcare supply chain</p>
          <ul className="hdr-strip__links" aria-label="Contact MedihubX">
            {phoneNumbers(contact).map((p) => (
              <li key={p}>
                <a href={telHref(p)}>
                  <Icon name="phone" size={13} /> {p}
                </a>
              </li>
            ))}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" size={13} /> {contact.email}
                </a>
              </li>
            )}
            {address && (
              <li className="hdr-strip__loc">
                <a href={mapLinks(address).view} target="_blank" rel="noopener noreferrer">
                  <Icon name="pin" size={13} /> Kasarwadi, Pune<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="hdr-bar">
        <div className="container hdr-bar__inner">
          <Logo priority />

          <nav className="hdr-nav" aria-label="Main" ref={navRef}>
            <ul className="hdr-nav__list">
              {navigation
                .filter((item) => !item.mobileOnly)
                .map((item) => {
                  const active = isActive(pathname, item);
                  if (!item.children) {
                    return (
                      <li key={item.href}>
                        <Link href={item.href} className="hdr-nav__link" aria-current={active ? "page" : undefined}>
                          {item.shortLabel ? (
                            <>
                              <span className="lbl-full">{item.label}</span>
                              <span className="lbl-short" aria-hidden="true">
                                {item.shortLabel}
                              </span>
                            </>
                          ) : (
                            item.label
                          )}
                        </Link>
                      </li>
                    );
                  }
                  const menuId = `menu-${item.label.toLowerCase()}`;
                  const expanded = openMenu === item.label;
                  return (
                    <li
                      key={item.href}
                      className="hdr-nav__has-menu"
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
                        className="hdr-nav__link hdr-nav__trigger"
                        data-active={active || undefined}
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
                        <Icon name="chevron" size={14} className="hdr-nav__chevron" />
                      </button>
                      <div id={menuId} className="mega" hidden={!expanded}>
                        <ul className="mega__grid">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="mega__item"
                                aria-current={pathname === child.href ? "page" : undefined}
                                onClick={() => setOpenMenu(null)}
                              >
                                <span className="mega__icon" aria-hidden="true">
                                  <Icon name={child.icon ?? "arrow"} size={18} />
                                </span>
                                <span>
                                  <span className="mega__label">{child.label}</span>
                                  {child.description && <span className="mega__desc">{child.description}</span>}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mega__foot">
                          <span>One partner across medicines, supplies, procurement and inventory.</span>
                          <Link href={item.href} onClick={() => setOpenMenu(null)}>
                            View all {item.label.toLowerCase()} <Icon name="arrow" size={14} />
                          </Link>
                        </div>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </nav>

          <div className="hdr-actions">
            <Link href="/contact" className="btn btn--ghost hdr-actions__contact" aria-current={pathname === "/contact" ? "page" : undefined}>
              Contact Us
            </Link>
            <button type="button" className="btn btn--primary hdr-actions__cta" onClick={() => openLeadForm({ source: "header" })}>
              <span className="lbl-full">Get a Quote</span>
              <span className="lbl-short" aria-hidden="true">
                Get a Quote
              </span>
            </button>
            {contact.phone && (
              <a href={telHref(contact.phone)} className="hdr-icon-btn hdr-icon-btn--call" aria-label={`Call MedihubX on ${contact.phone}`}>
                <Icon name="phone" size={18} />
              </a>
            )}
            <button
              ref={toggleRef}
              type="button"
              className="hdr-icon-btn hdr-menu-btn"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <Icon name={drawerOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      <div className="drawer-backdrop" hidden={!drawerOpen} onClick={closeDrawer} />
      <div id="mobile-drawer" ref={drawerRef} className="drawer" role="dialog" aria-modal="true" aria-label="Menu" hidden={!drawerOpen}>
        <div className="drawer__head">
          <Logo />
          <button type="button" className="hdr-icon-btn" aria-label="Close menu" onClick={closeDrawer}>
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav aria-label="Main (mobile)" className="drawer__nav">
          <ul>
            {navigation.map((item) => {
              const active = isActive(pathname, item);
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="drawer__link" aria-current={active ? "page" : undefined}>
                      {item.label}
                      <Icon name="arrow" size={16} />
                    </Link>
                  </li>
                );
              }
              const groupId = `drawer-${item.label.toLowerCase()}`;
              const expanded = openGroup === item.label || (openGroup === null && active);
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    className="drawer__link drawer__toggle"
                    data-active={active || undefined}
                    aria-expanded={expanded}
                    aria-controls={groupId}
                    onClick={() => setOpenGroup(expanded ? "" : item.label)}
                  >
                    {item.label}
                    <Icon name="chevron" size={16} className="drawer__chevron" />
                  </button>
                  <ul id={groupId} className="drawer__sub" hidden={!expanded}>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="drawer__sublink" aria-current={pathname === child.href ? "page" : undefined}>
                          <span className="mega__icon" aria-hidden="true">
                            <Icon name={child.icon ?? "arrow"} size={16} />
                          </span>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={item.href} className="drawer__sublink drawer__sublink--all">
                        View all {item.label.toLowerCase()}
                      </Link>
                    </li>
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="drawer__foot">
          <div className="drawer__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                closeDrawer();
                openLeadForm({ source: "mobile-menu" });
              }}
            >
              Get a Quote
            </button>
            <Link href={primaryCta.href} className="btn btn--ghost">
              {primaryCta.label}
            </Link>
          </div>
          <ul className="drawer__contact">
            {phoneNumbers(contact).map((p) => (
              <li key={p}>
                <a href={telHref(p)}>
                  <span className="mega__icon" aria-hidden="true">
                    <Icon name="phone" size={16} />
                  </span>
                  {p}
                </a>
              </li>
            ))}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>
                  <span className="mega__icon" aria-hidden="true">
                    <Icon name="mail" size={16} />
                  </span>
                  {contact.email}
                </a>
              </li>
            )}
            {address && (
              <li>
                <a href={mapLinks(address).view} target="_blank" rel="noopener noreferrer">
                  <span className="mega__icon" aria-hidden="true">
                    <Icon name="pin" size={16} />
                  </span>
                  Kasarwadi, Pune — get directions<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
}
