
import React, { useState } from "react";
import {
  Menu,
  X,
  Eye,
  ChevronDown,
  KeyRound,
  UserPlus,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const moreServices = [
  {
    label: "Property Assistance",
    href: "/property-assistance",
    description: "Key collection & apartment cleaning",
    icon: KeyRound,
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">

        {/* BRAND */}

        <a
          href="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#17324D] text-white">
            <Eye size={25} strokeWidth={2} />
          </span>

          <span>
            <span className="block text-xl font-extrabold tracking-tight text-[#17324D]">
              ViewForMe
            </span>

            <span className="block text-[10px] font-medium tracking-wider text-slate-500">
              YOUR EYES ON THE PROPERTY
            </span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-[#2A9D8F]"
            >
              {link.label}
            </a>
          ))}

          {/* MORE SERVICES DROPDOWN */}

          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition ${
                moreOpen
                  ? "text-[#2A9D8F]"
                  : "text-slate-600 hover:text-[#2A9D8F]"
              }`}
            >
              More Services

              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full z-50 w-80 pt-4">
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                  {moreServices.map((service) => {
                    const Icon = service.icon;

                    return (
                      <a
                        key={service.label}
                        href={service.href}
                        onClick={closeMenus}
                        className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-[#F1F9F7]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F6F2] text-[#2A9D8F]">
                          <Icon size={20} />
                        </span>

                        <span>
                          <span className="block text-sm font-semibold text-[#17324D]">
                            {service.label}
                          </span>

                          <span className="mt-1 block text-xs leading-5 text-slate-500">
                            {service.description}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP ACTION BUTTONS */}

        <div className="hidden shrink-0 items-center gap-2 lg:flex">

          {/* BECOME A VIEWER */}

          <a
            href="/become-a-viewer"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#2A9D8F] px-4 py-3 text-sm font-semibold text-[#2A9D8F] transition hover:bg-[#E8F6F3]"
          >
            <UserPlus size={17} />
            Become a Viewer
          </a>

          {/* BOOK A VIEWING */}

          <a
            href="/book"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-[#2A9D8F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#238579]"
          >
            Book a Viewing
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}

        <button
          type="button"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-[#17324D] lg:hidden"
        >
          {menuOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}

      {menuOpen && (
        <div className="max-h-[calc(100vh-80px)] overflow-y-auto border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">

            {/* MAIN LINKS */}

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenus}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#2A9D8F]"
              >
                {link.label}
              </a>
            ))}

            {/* MOBILE MORE SERVICES */}

            <div className="my-3 border-t border-slate-100 pt-4">
              <p className="mb-2 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                More Services
              </p>

              {moreServices.map((service) => {
                const Icon = service.icon;

                return (
                  <a
                    key={service.label}
                    href={service.href}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#F1F9F7] hover:text-[#2A9D8F]"
                  >
                    <Icon
                      size={19}
                      className="text-[#2A9D8F]"
                    />

                    {service.label}
                  </a>
                );
              })}
            </div>

            {/* MOBILE ACTION BUTTONS */}

            <div className="mt-3 flex flex-col gap-3">

              {/* BECOME A VIEWER */}

              <a
                href="/viewer-registration"
                onClick={closeMenus}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2A9D8F] px-5 py-3.5 text-center text-sm font-semibold text-[#2A9D8F] transition hover:bg-[#E8F6F3]"
              >
                <UserPlus size={18} />
                Become a Viewer
              </a>

              {/* BOOK A VIEWING */}

              <a
                href="/book"
                onClick={closeMenus}
                className="rounded-xl bg-[#2A9D8F] px-5 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#238579]"
              >
                Book a Viewing
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
