// ============================================
// Navbar.jsx - EDGE SAFE (ROUTE AWARE ACTIVE)
// ============================================

import React, { useRef, useEffect, useState } from "react";
import { NAVIGATION_DATA } from "./constants";
import { MegaMenu } from "./MegaMenu";
import AnnouncementTicker from "./AnnouncementTicker";
import { Moon, Sun, Phone, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";


export const Navbar = ({
  onToggleMobileMenu,
  activeMegaKey,
  setActiveMegaKey,
}) => {
  const timeoutRef = useRef(null);
  const [theme, setTheme] = useState("light");
  const location = useLocation();

  /* =======================
     ROUTE AWARE FLAGS
  ======================= */
  const isServicesRoute = location.pathname.startsWith("/services");

  /* =======================
     THEME INIT
  ======================= */
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.toggle(
      "dark",
      storedTheme === "dark"
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle(
      "dark",
      nextTheme === "dark"
    );
  };

  /* =======================
     CLOSE MEGA ON ROUTE CHANGE
  ======================= */
  useEffect(() => {
    setActiveMegaKey(null);
  }, [location.pathname, setActiveMegaKey]);

  /* =======================
     MEGA MENU HANDLERS
  ======================= */
  const handleMouseEnter = (key) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMegaKey(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMegaKey(null);
    }, 250);
  };

  return (
    <>
      {/* =======================
         ANNOUNCEMENT BANNER
      ======================= */}
      <div className="fixed  top-0 left-0 right-0 z-[9999] h-[43px] overflow-hidden rounded-b-xl bg-bgDark dark:bg-surfaceLight flex items-center">
        <AnnouncementTicker />
      </div>

      {/* =======================
         NAVBAR
      ======================= */}
      <nav className="fixed top-[43px] left-0 right-0 z-50 h-20 border-b bg-bgLight dark:bg-bgDark border-borderLight dark:border-borderDark">
        <div className="flex items-center w-full h-full px-6 mx-auto lg:px-6 xl:px-20 max-w-screen">

          {/* LEFT CLUSTER */}
          <div className="flex items-center h-full">

            {/* LOGO */}
                        {/* <Link to="/" className="flex items-center flex-shrink-0 h-16 w-36">
              <img
                className="object-contain h-12 dark:hidden"
                src="/rm-logo.webp"
                alt="Riskman"
              />
              <img
                className="hidden object-contain h-12 w-28 dark:block"
                src="/riskman-logo-white.svg"
                alt="Riskman"
              />
            </Link> */}


            {/* LOGO */}
<Link to="/" className="flex items-center flex-shrink-0 w-[140px] h-[48px]">
  <img
    className="object-contain w-full h-full dark:hidden"
    src="/rm-logo.webp"
    width="1500"
    height="400"
    alt="RiskMan Consulting"
  />
  <img
    className="hidden object-contain w-full h-full dark:block"
    src="/riskman-logo-white.svg"
    width="1903"
    height="331"
    alt="RiskMan Consulting"
  />
</Link>



            {/* DESKTOP NAV */}
            <div className="items-center hidden h-full lg:flex">
              {NAVIGATION_DATA.mainNav.map((item) => {
                const isMega = item.type === "mega";

                // ✅ FINAL ACTIVE LOGIC
                const isActive =
                  activeMegaKey === item.key ||
                  (item.key === "services" && isServicesRoute);

                return (
                  <div
                    key={item.label}
                    className="relative flex items-center h-full"
                    {...(isMega && {
                      onMouseEnter: () => handleMouseEnter(item.key),
                      onMouseLeave: handleMouseLeave,
                    })}
                  >
                    <Link
                      to={item.path}
                      className={`
                        flex items-center gap-1.5 px-2.5 xl:px-5 py-2 rounded-lg
                        text-[13px] font-medium transition-all whitespace-nowrap
                        ${isActive
                          ? "bg-brandAccent/15 text-brandPrimary dark:text-brandGold"
                          : "text-brandDark dark:text-brandLight hover:bg-brandPrimary/10"
                        }
                      `}
                    >
                      {item.label}

                      {isMega && (
                        <svg
                          className={`w-4 h-4 transition-transform ${isActive ? "rotate-180" : ""
                            }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      )}
                    </Link>

                    {/* Always mounted, hidden until hovered: the menu's links
                        must be in the HTML for search engines to find the
                        pages they lead to (crawlers never hover). */}
                    {isMega && (
                      <div
                        className={`absolute left-0 z-50 top-full ${activeMegaKey === item.key ? "" : "hidden"}`}
                        onMouseEnter={() => handleMouseEnter(item.key)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <MegaMenu menuKey={item.key} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT CLUSTER */}
          <div className="flex items-center gap-3 ml-auto transition-all">

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="flex items-center justify-center w-10 h-10 transition rounded-full bg-brandPrimary/10 dark:bg-brandAccent/10 hover:scale-110"
            >
              {theme === "dark" ? (
                <Moon className="text-brandGold" size={18} />
              ) : (
                <Sun className="text-brandPrimary" size={18} />
              )}
            </button>

            {/* DESKTOP CTA */}
            {/* <Link
              to="/contact"
              className="hidden mr-10  lg:flex items-center gap-2 h-[42px] px-5 text-[14px] font-semibold text-white rounded-full bg-brandDark dark:bg-brandGold hover:bg-brandNavy shadow-md transition"
            > */}

            {/* shrink-0 + whitespace-nowrap: the nav squeezes this flex item on
                narrower desktop widths, which wrapped the label onto two lines. */}
            <Link
              to="/contact"
              aria-label="Get In Touch"
              className="hidden lg:flex shrink-0 whitespace-nowrap items-center justify-center gap-2 h-[42px] w-[42px] xl:w-auto xl:px-5 text-[14px] font-semibold text-white rounded-full bg-brandDark dark:bg-brandGold hover:bg-brandNavy shadow-md transition"
            >
              <Phone size={12} className="shrink-0" />
              <span className="hidden xl:inline text-[12px] leading-none">Get In Touch</span>
              <ArrowRight size={12} className="hidden xl:block shrink-0" />
            </Link>

            {/* MOBILE MENU */}
            <button
              onClick={onToggleMobileMenu}
              aria-label="Open menu"
              className="p-2 rounded-lg lg:hidden text-brandDark dark:text-brandLight hover:bg-brandPrimary/10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>

        {/* BACKDROP */}
        {activeMegaKey && (
          <div className="fixed inset-0 top-[123px] z-[45] bg-black/40 backdrop-blur-lg pointer-events-none" />
        )}
      </nav>
    </>
  );
};

export default Navbar;