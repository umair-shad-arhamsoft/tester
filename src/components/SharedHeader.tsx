"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { faFacebookF, faLinkedinIn, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const NAV_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Join us", href: "/join-us" },
];

export const SOCIAL_ICONS = [
  { label: "Facebook", icon: faFacebookF, hover: "hover:bg-[#3b5998]", href: "https://www.facebook.com/offshoreemployee" },
  { label: "LinkedIn", icon: faLinkedinIn, hover: "hover:bg-[#0a66c2]", href: "https://www.linkedin.com/company/offshore-employee" },
  { label: "Twitter", icon: faXTwitter, hover: "hover:bg-[#1da1f2]", href: "https://x.com/off_employee" },
];

interface SharedHeaderProps {
  menuId?: string;
}

export const SharedHeader = ({ menuId = "mobile-menu" }: SharedHeaderProps): JSX.Element => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const menuOpenedAtRef = useRef(0);
  const pathname = usePathname();

  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !mobileBarRef.current) return;

    const updateMenuPosition = () => {
      if (!mobileBarRef.current) return;
      const rect = mobileBarRef.current.getBoundingClientRect();
      setMenuStyle({
        position: "fixed",
        top: rect.bottom + 4,
        left: 10,
        width: "calc(100vw - 20px)",
        zIndex: 9990,
      });
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        updateMenuPosition();
      });
    };

    updateMenuPosition();
    window.addEventListener("scroll", scheduleUpdate, true);
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate, true);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (href === "/join-us") return pathname === "/join-us";
    if (href === "/testimonials") return pathname === "/testimonials";
    return false;
  };

  const mobileBackdrop = mobileOpen && mounted ? createPortal(
    <button
      type="button"
      aria-label="Close menu"
      className="fixed inset-0 xl:hidden"
      style={{ zIndex: 9985, background: "transparent" }}
      onClick={() => {
        // Guard against ghost clicks on Android: ignore close events within
        // 350ms of opening (the synthetic click from the opening tap can land
        // on the newly-rendered backdrop and cause an immediate close).
        if (Date.now() - menuOpenedAtRef.current < 350) return;
        closeMenu();
      }}
    />,
    document.body,
  ) : null;

  const mobileMenu = mobileOpen && mounted ? createPortal(
    <div
      id={menuId}
      style={menuStyle}
      className="hero-mobile-menu rounded-2xl border border-white/10 bg-black px-6 py-5 xl:hidden"
    >
      <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
        {NAV_LINKS.map(({ label, href }) => {
          const active = isActive(href);
          return (
            <Link
              key={label}
              href={href}
              onClick={closeMenu}
              className={
                active
                  ? "flex items-center justify-center rounded-[40px] border border-white bg-[rgba(255,255,255,0.23)] py-[9px] font-['Inter',sans-serif] text-[15px] text-white"
                  : "flex items-center justify-center rounded-[40px] border border-white/40 py-[9px] font-['Inter',sans-serif] text-[15px] text-white hover:bg-white/10"
              }
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-4 flex items-center gap-2">
        {SOCIAL_ICONS.map(({ label, icon, hover, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#364153] text-white ${hover}`}
          >
            <FontAwesomeIcon icon={icon} className="h-[15px] w-[15px]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>,
    document.body,
  ) : null;

  return (
    <header className={`relative w-full ${mobileOpen ? "z-[9996]" : "z-50"}`}>

      <div className="hidden h-[64px] 2xl:h-[80px] items-center justify-between xl:flex pl-[13px] sm:pl-[20px] xl:pl-[36px] pr-[13px] sm:pr-[20px] xl:pr-[6px] 2xl:pl-[43px] 2xl:pr-[28px]">

        <div className="flex items-center gap-[40px] xl:gap-[97px]">
          <Link href="/" aria-label="Offshore Employee home" className="shrink-0">
            <img
              src="/figmaAssets/image--offshore-employee-.png"
              alt="Offshore Employee"
              className="h-[32px] object-contain brightness-0 invert w-[130px] sm:w-[230px] 2xl:w-[254px]"
            />
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-[8px]">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <Link
                  key={label}
                  href={href}
                  data-testid={`nav-link-${label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={
                    active
                      ? "flex h-[34px] items-center justify-center rounded-[40px] border border-white bg-[rgba(255,255,255,0.23)] px-[18px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-normal leading-6 tracking-[-0.3125px] text-white whitespace-nowrap"
                      : "flex h-[34px] items-center justify-center rounded-[40px] border border-white/50 px-[18px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-normal leading-6 tracking-[-0.3125px] text-white whitespace-nowrap transition-all duration-200 hover:border-white hover:bg-white/10"
                  }
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-[7px] 2xl:gap-[10px]">
          {SOCIAL_ICONS.map(({ label, icon, hover, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              data-testid={`social-${label.toLowerCase()}`}
              className={`flex h-[39px] 2xl:h-[44px] w-[39px] 2xl:w-[44px] shrink-0 items-center justify-center rounded-full bg-[#364153] text-white transition-colors duration-200 ${hover}`}
            >
              <FontAwesomeIcon icon={icon} className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
          <Link
            href="/hire-talent"
            data-testid="button-hire-talent-nav"
            className={`${pathname === "/hire-talent" ? "bg-white" : "text-white border-[#bc0000] bg-[#bc0000] hover:scale-[1.03] hover:bg-white hover:text-[#be0202]"} group gap-3 px-[16px] 2xl:px-[17px] py-[7px] 2xl:py-[8px] inline-flex items-center justify-center rounded-full border-2  font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] transition-all duration-200`}
          >
            Hire Talent
          </Link>
        </div>
      </div>

      <div
        ref={mobileBarRef}
        className={`relative flex h-[64px] items-center justify-between px-2 xl:hidden ${mobileOpen ? "z-[9995]" : ""}`}
      >
        <Link href="/" aria-label="Offshore Employee home">
          <img
            src="/figmaAssets/image--offshore-employee-.png"
            alt="Offshore Employee"
            className="h-7 object-contain brightness-0 invert w-[130px] sm:w-[230px] 2xl:w-[254px]"
          />
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/hire-talent"
            data-testid="button-hire-talent-mobile"
            className={`${pathname === "/hire-talent" ? "bg-white" : "text-white border-[#bc0000] bg-[#bc0000] hover:scale-[1.03] hover:bg-white hover:text-[#be0202]"} rounded-[40px] px-4 py-[7px] font-['Inter',sans-serif] text-[12px] sm:text-[14px] font-normal`}
          >
            Hire Talent
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            data-testid="button-menu-toggle"
            onClick={(event) => {
              event.stopPropagation();
              if (mobileOpen) {
                // Guard against ghost click immediately closing the menu on Android.
                if (Date.now() - menuOpenedAtRef.current < 350) return;
                setMobileOpen(false);
              } else {
                menuOpenedAtRef.current = Date.now();
                setMobileOpen(true);
              }
            }}
            className="flex min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white [&_svg]:pointer-events-none"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileBackdrop}
      {mobileMenu}
    </header>
  );
};
