"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import {
  companyLinks,
  resourceLinks,
  serviceMenu,
  industryMenu,
} from "@/content/nav";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";

type MenuKey = "services" | "industries" | "company" | "resources";

const menuOrder: MenuKey[] = ["services", "industries", "company", "resources"];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [drawer, setDrawer] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const solid = scrolled || open || drawer;
  // On the home page the hero is a full-bleed dark image, so the transparent
  // nav needs light text until it solidifies on scroll / open.
  const overDark = pathname === "/" && !solid;

  return (
    <>
      {/* full-page blur+dim behind the open mega-menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="nav-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed inset-0 z-40 hidden bg-ink/25 backdrop-blur-md xl:block"
            aria-hidden
          />
        )}
      </AnimatePresence>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          overDark ? "text-bone" : "text-ink",
          solid
            ? "border-b border-[var(--line)] bg-paper/90 text-ink backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
        onMouseLeave={() => setOpen(null)}
      >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Sequoia Security home" className="shrink-0">
          <Logo />
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          <MenuTrigger label="Services" active={open === "services"} onOpen={() => setOpen("services")} />
          <MenuTrigger label="Industries" active={open === "industries"} onOpen={() => setOpen("industries")} />
          <MenuTrigger label="Company" active={open === "company"} onOpen={() => setOpen("company")} />
          <TopLink href="/service-area" pathname={pathname}>Service Area</TopLink>
          <MenuTrigger label="Resources" active={open === "resources"} onOpen={() => setOpen("resources")} />
          <TopLink href="/contact" pathname={pathname}>Contact</TopLink>
        </nav>

        {/* right cluster, full (xl and up) */}
        <div className="hidden items-center gap-5 xl:flex">
          <a
            href={site.phone.href}
            className="group flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-current opacity-80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="transition-colors group-hover:text-signal">
              {site.phone.display}
            </span>
          </a>
          <ButtonLink href="/contact" variant="signal" shimmer={false}>
            Request a Quote
          </ButtonLink>
        </div>

        {/* compact cluster, below xl: quote CTA + menu */}
        <div className="flex items-center gap-3 xl:hidden">
          <ButtonLink
            href="/contact"
            variant="signal"
            shimmer={false}
            className="hidden px-4 py-2.5 text-[0.62rem] sm:inline-flex"
          >
            Quote
          </ButtonLink>
          <button
            type="button"
            className="group grid h-11 w-11 place-items-center border border-current/25"
            aria-label="Open menu"
            aria-expanded={drawer}
            onClick={() => setDrawer(true)}
          >
            <span className="pointer-events-none flex flex-col items-center gap-[5px]">
              <span className="h-0.5 w-5 bg-current transition-[width] duration-300 group-hover:w-6" />
              <span className="h-0.5 w-6 bg-current transition-[width] duration-300" />
              <span className="h-0.5 w-5 bg-current transition-[width] duration-300 group-hover:w-6" />
            </span>
          </button>
        </div>
      </div>

      {/* mega-menu panels (desktop) */}
      <AnimatePresence>
        {open && <MegaPanel menu={open} key={open} />}
      </AnimatePresence>

      </header>

      {/* mobile drawer — OUTSIDE <header> on purpose: the header's backdrop-filter
          would otherwise become the containing block for this fixed element and
          clamp it to the 72px bar height. */}
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} pathname={pathname} />
    </>
  );
}

function TopLink({
  href,
  pathname,
  children,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const active = pathname === href || pathname.startsWith(href + "/");
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] transition-opacity",
        active ? "text-signal" : "text-current opacity-65 hover:opacity-100",
      )}
    >
      {children}
      <span
        className={cn(
          "absolute inset-x-3 bottom-1 h-px origin-left bg-signal transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

function MenuTrigger({
  label,
  active,
  onOpen,
}: {
  label: string;
  active: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      onMouseEnter={onOpen}
      onFocus={onOpen}
      aria-expanded={active}
      className={cn(
        "group relative px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] transition-opacity",
        active ? "opacity-100" : "text-current opacity-65 hover:opacity-100",
      )}
    >
      {label}
      <span
        className={cn(
          "absolute inset-x-3 bottom-1 h-px origin-left bg-signal transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </button>
  );
}

function MegaPanel({ menu }: { menu: MenuKey }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-x-0 top-full hidden border-b border-[var(--line)] bg-paper/97 backdrop-blur-xl xl:block"
    >
      <div className="container-page py-10">
        {menu === "services" && (
          <div className="grid grid-cols-2 gap-10">
            <MenuColumn
              eyebrow="People on the ground"
              title="Protective Services"
              links={serviceMenu.protective}
              overview={{ label: "All services", href: "/services" }}
            />
            <MenuColumn
              eyebrow="Systems & monitoring"
              title="Security Technology"
              links={serviceMenu.technology}
            />
          </div>
        )}
        {menu === "industries" && (
          <div>
            <MenuColumnHead eyebrow="Sectors we serve" title="Industries" />
            <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-1 md:grid-cols-4">
              {industryMenu.map((l) => (
                <MenuLink key={l.href} {...l} />
              ))}
            </div>
            <MenuLink label="All industries" href="/industries" overview />
          </div>
        )}
        {menu === "company" && (
          <div className="max-w-md">
            <MenuColumn eyebrow="The company" title="Company" links={companyLinks} />
          </div>
        )}
        {menu === "resources" && (
          <div className="max-w-md">
            <MenuColumn eyebrow="Learn more" title="Resources" links={resourceLinks} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function MenuColumnHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-signal">
        {eyebrow}
      </p>
      <p className="mt-1 font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-ink">
        {title}
      </p>
    </div>
  );
}

function MenuColumn({
  eyebrow,
  title,
  links,
  overview,
}: {
  eyebrow: string;
  title: string;
  links: { label: string; href: string }[];
  overview?: { label: string; href: string };
}) {
  return (
    <div>
      <MenuColumnHead eyebrow={eyebrow} title={title} />
      <div className="mt-5 grid gap-0.5">
        {links.map((l) => (
          <MenuLink key={l.href} {...l} />
        ))}
        {overview && <MenuLink {...overview} overview />}
      </div>
    </div>
  );
}

function MenuLink({
  label,
  href,
  overview,
}: {
  label: string;
  href: string;
  overview?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-2 px-2 py-2 text-sm transition-colors hover:bg-ink/[0.04]",
        overview ? "mt-2 text-muted" : "text-muted hover:text-ink",
      )}
    >
      <span className={overview ? "font-mono text-[0.66rem] uppercase tracking-[0.1em]" : ""}>
        {label}
      </span>
    </Link>
  );
}

function MobileDrawer({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const linkVariants = {
    hidden: { opacity: 0, y: 24 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    }),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          className="panel-ink fixed inset-0 z-50 overflow-y-auto text-bone xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="container-page flex h-[72px] items-center justify-between">
            <Logo />
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="group text-bone"
            >
              <span className="flex flex-col items-end gap-1.5">
                <span className="h-0.5 w-7 rotate-45 bg-bone transition-transform" />
                <span className="h-0.5 w-7 -translate-y-[7px] -rotate-45 bg-bone transition-transform" />
              </span>
            </button>
          </div>

          <nav className="container-page flex flex-col gap-6 pb-16 pt-6" aria-label="Mobile">
            {menuOrder.map((key, i) => (
              <motion.div
                key={key}
                custom={i}
                variants={reduce ? undefined : linkVariants}
                initial="hidden"
                animate="show"
              >
                {key === "services" && (
                  <DrawerGroup title="Services" links={[...serviceMenu.protective, ...serviceMenu.technology]} pathname={pathname} />
                )}
                {key === "industries" && (
                  <DrawerGroup title="Industries" links={industryMenu} pathname={pathname} />
                )}
                {key === "company" && (
                  <DrawerGroup title="Company" links={companyLinks} pathname={pathname} />
                )}
                {key === "resources" && (
                  <DrawerGroup
                    title="Resources"
                    links={[
                      ...resourceLinks,
                      { label: "Service Area", href: "/service-area" },
                      { label: "Contact", href: "/contact" },
                    ]}
                    pathname={pathname}
                  />
                )}
              </motion.div>
            ))}

            <motion.div
              custom={menuOrder.length}
              variants={reduce ? undefined : linkVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-4 border-t border-[var(--line-inv)] pt-8"
            >
              <ButtonLink href="/contact" variant="signal" size="lg" className="w-full" shimmer={false}>
                Request a Quote
              </ButtonLink>
              <a
                href={site.phone.href}
                className="flex items-center justify-center gap-2 text-center font-mono text-sm uppercase tracking-[0.1em] text-bone-dim"
              >
                <span className="h-2 w-2 rounded-full bg-signal" />
                <span>{site.phone.display}</span>
              </a>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );

  function DrawerGroup({
    title,
    links,
    pathname,
  }: {
    title: string;
    links: { label: string; href: string }[];
    pathname: string;
  }) {
    return (
      <div>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-signal">
          {title}
        </p>
        <div className="mt-3 flex flex-col">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b border-[var(--line-inv)] py-3 font-display text-lg font-bold uppercase tracking-[-0.01em] transition-colors",
                  active ? "text-signal" : "text-bone hover:text-signal",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    );
  }
}
