// src/components/islands/Nav.tsx
// Sticky dark glassmorphic nav matching Obsidian Precision design system.
// Features: flyout dropdown for Projects, "Download Resume" CTA, mobile sheet.

import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '../../lib/cn';

// ─── Links ────────────────────────────────────────────────────────

const NAV_LINKS: Array<{ label: string; href: string; hasPanel?: boolean }> = [
  { label: 'About',      href: '/about' },
  { label: 'Projects',   href: '/projects', hasPanel: true },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact',    href: '/contact' },
];

/** True for the section page itself and anything under it. */
function isCurrent(pathname: string, href: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return path === href || path.startsWith(`${href}/`);
}

// ─── Panel link sub-components ────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      margin: '0 0 0.5rem',
      fontSize: 'var(--text-xs)',
      fontWeight: 600,
      color: 'var(--color-text-tertiary)',
    }}>
      {children}
    </p>
  );
}

function PanelLink({ href, title, sub, onClick }: { href: string; title: string; sub: string; onClick: () => void }) {
  return (
    <a href={href} className="panel-link" onClick={onClick}>
      <span style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-primary)' }}>
        {title}
      </span>
      <span className="panel-link-sub" style={{ display: 'block', marginTop: '0.15rem', fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
        {sub}
      </span>
    </a>
  );
}

interface NavProject {
  slug: string;
  title: string;
  category: string;
}

function ProjectsPanelContent({ navProjects, onNavigate }: { navProjects: NavProject[]; onNavigate: () => void }) {
  return (
    <div style={{ padding: '1.25rem 1.5rem', width: 440, boxSizing: 'border-box' }}>
      <SectionLabel>Featured</SectionLabel>
      {navProjects.map((p) => (
        <PanelLink key={p.slug} href={`/projects/${p.slug}`} title={p.title} sub={p.category} onClick={onNavigate} />
      ))}
      <div style={{ marginTop: '0.75rem', paddingLeft: '0.75rem' }}>
        <a href="/projects" onClick={onNavigate} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '2.75rem', fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-accent)', textDecoration: 'none' }}>
          All projects <span aria-hidden="true">&nbsp;→</span>
        </a>
      </div>
    </div>
  );
}

// ─── Download icon ────────────────────────────────────────────────

function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

// ─── Hamburger icon ───────────────────────────────────────────────

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <>
          <line x1="4" y1="4" x2="16" y2="16" />
          <line x1="16" y1="4" x2="4"  y2="16" />
        </>
      ) : (
        <>
          <line x1="3" y1="6"  x2="17" y2="6"  />
          <line x1="3" y1="10" x2="17" y2="10" />
          <line x1="3" y1="14" x2="17" y2="14" />
        </>
      )}
    </svg>
  );
}

// ─── Nav component ────────────────────────────────────────────────

export default function Nav({ navProjects, pathname }: { navProjects: NavProject[]; pathname: string }) {
  const [isPanelOpen, setPanel] = useState(false);
  const [isMobileOpen, setMobile] = useState(false);

  const projectsRef  = useRef<HTMLDivElement>(null);
  const toggleRef    = useRef<HTMLButtonElement>(null);
  const hoverOpened  = useRef(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeRef     = useRef<HTMLButtonElement>(null);
  const sheetRef     = useRef<HTMLDivElement>(null);
  const wasMobile    = useRef(false);

  const closePanel  = useCallback(() => setPanel(false), []);
  const closeMobile = useCallback(() => setMobile(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (projectsRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
      setPanel(false);
      setMobile(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!projectsRef.current?.contains(e.target as Node)) setPanel(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  // Mobile sheet: focus the close button on open, the hamburger on close
  useEffect(() => {
    if (isMobileOpen) closeRef.current?.focus({ preventScroll: true });
    else if (wasMobile.current) hamburgerRef.current?.focus({ preventScroll: true });
    wasMobile.current = isMobileOpen;
  }, [isMobileOpen]);

  const trapFocus = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const focusable = sheetRef.current?.querySelectorAll<HTMLElement>('a[href], button');
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handler = (e: MediaQueryListEvent) => { if (e.matches) setMobile(false); };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const openOnHover = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || isPanelOpen) return;
    hoverOpened.current = true;
    setPanel(true);
  };

  const togglePanel = () => {
    // A click on the chevron right after hover opened the panel keeps it open
    if (isPanelOpen && hoverOpened.current) {
      hoverOpened.current = false;
      return;
    }
    hoverOpened.current = false;
    setPanel((v) => !v);
  };

  return (
    <>
      {/* ── Header bar ──────────────────────────────────────────── */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(13, 13, 21, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}>
        <nav
          aria-label="Main navigation"
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') closePanel(); }}
          onBlur={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closePanel();
          }}
          style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '3.5rem' }}>

            {/* Wordmark */}
            <a href="/" aria-label="Shehzad Anwar — home" className="nav-wordmark">
              SA.
            </a>

            {/* Desktop nav links */}
            <div
              role="list"
              aria-label="Site sections"
              className={cn('hidden md:flex')}
              style={{ alignItems: 'center', alignSelf: 'stretch', gap: '0.125rem', flex: 1, justifyContent: 'center' }}
            >
              {NAV_LINKS.map(({ label, href, hasPanel }) => (
                <div
                  key={label}
                  role="listitem"
                  ref={hasPanel ? projectsRef : undefined}
                  onPointerEnter={hasPanel ? openOnHover : closePanel}
                  style={{ position: 'relative', display: 'flex', alignItems: 'center', height: '100%' }}
                >
                  <a
                    href={href}
                    className="nav-link"
                    aria-current={isCurrent(pathname, href) ? 'page' : undefined}
                  >
                    {label}
                  </a>

                  {hasPanel && (
                    <>
                      <button
                        ref={toggleRef}
                        type="button"
                        className="nav-toggle"
                        aria-expanded={isPanelOpen}
                        aria-controls="projects-panel"
                        aria-label="Featured projects menu"
                        onClick={togglePanel}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isPanelOpen ? 'rotate(180deg)' : 'none' }}>
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>

                      {/* ── Flyout panel ────────────────────────── */}
                      <div
                        id="projects-panel"
                        inert={!isPanelOpen}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '50%',
                          width: 'max-content',
                          transform: 'translateX(-50%)',
                          display: 'grid',
                          gridTemplateRows: isPanelOpen ? '1fr' : '0fr',
                          transition: 'grid-template-rows var(--duration-base) var(--ease-out-expo)',
                          borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
                          boxShadow: isPanelOpen ? 'var(--shadow-card-hover)' : 'none',
                          zIndex: 40,
                        }}
                      >
                        <div style={{ overflow: 'hidden', minHeight: 0 }}>
                          <div style={{
                            backgroundColor: 'var(--color-surface)',
                            border: '1px solid var(--color-border)',
                            borderTop: 'none',
                            borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
                          }}>
                            <ProjectsPanelContent navProjects={navProjects} onNavigate={closePanel} />
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop CTA — Download Resume */}
            <a
              href="/SA_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={cn('nav-resume', 'hidden md:inline-flex')}
            >
              <DownloadIcon />
              Download Resume
            </a>

            {/* Mobile hamburger */}
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-sheet"
              className={cn('flex md:hidden')}
              style={{ width: '2.75rem', height: '2.75rem', padding: 0, border: 'none', background: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--color-text-primary)', alignItems: 'center', justifyContent: 'center' }}
            >
              <HamburgerIcon open={isMobileOpen} />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile backdrop ──────────────────────────────────────── */}
      <div
        aria-hidden="true"
        onClick={closeMobile}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          zIndex: 40,
          opacity: isMobileOpen ? 1 : 0,
          pointerEvents: isMobileOpen ? 'auto' : 'none',
          transition: `opacity var(--duration-base) var(--ease-out-expo)`,
        }}
      />

      {/* ── Mobile sheet ─────────────────────────────────────────── */}
      <div
        id="mobile-nav-sheet"
        ref={sheetRef}
        onKeyDown={trapFocus}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        inert={!isMobileOpen}
        style={{
          position: 'fixed',
          top: 0, right: 0, bottom: 0,
          width: 'min(320px, 85vw)',
          backgroundColor: 'var(--color-surface)',
          borderLeft: '1px solid var(--color-border)',
          zIndex: 50,
          overflowY: 'auto',
          padding: '1.25rem 1.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          transform: isMobileOpen ? 'translate3d(0,0,0)' : 'translate3d(100%,0,0)',
          transition: `transform var(--duration-base) var(--ease-out-expo)`,
          ...(isMobileOpen ? { willChange: 'transform' } : {}),
        }}
      >
        {/* Close button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
          <button
            ref={closeRef}
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation menu"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '2.75rem', height: '2.75rem', padding: 0, border: 'none', background: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--color-text-primary)' }}
          >
            <HamburgerIcon open={true} />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          <SheetSection label="Navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <SheetLink key={label} href={href} onClick={closeMobile} primary current={isCurrent(pathname, href)}>{label}</SheetLink>
            ))}
          </SheetSection>

          <SheetSection label="Featured Projects">
            {navProjects.map((p) => (
              <SheetLink key={p.slug} href={`/projects/${p.slug}`} onClick={closeMobile} current={isCurrent(pathname, `/projects/${p.slug}`)}>{p.title}</SheetLink>
            ))}
          </SheetSection>

          <div style={{ marginTop: '0.5rem' }}>
            <a
              href="/SA_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.375rem',
                width: '100%',
                minHeight: '2.75rem',
                padding: '0.625rem 1rem',
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-accent-on)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                textDecoration: 'none',
              }}
            >
              <DownloadIcon />
              Download Resume
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

// ─── Mobile sheet helpers ─────────────────────────────────────────

function SheetSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '1.5rem' }}>
      <SectionLabel>{label}</SectionLabel>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {children}
      </ul>
    </section>
  );
}

function SheetLink({ href, onClick, primary, current, children }: {
  href: string;
  onClick: () => void;
  primary?: boolean;
  current: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        onClick={onClick}
        className={cn('sheet-link', primary && 'sheet-link--primary')}
        aria-current={current ? 'page' : undefined}
      >
        {children}
      </a>
    </li>
  );
}
