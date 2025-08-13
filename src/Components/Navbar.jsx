import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { gsap } from "gsap";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const hideTimeoutRef = useRef(null);
  const navbarRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        hideTimeoutRef.current = setTimeout(
          () => setIsNavbarVisible(false),
          150
        );
      } else if (currentScrollY < lastScrollY) {
        setIsNavbarVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, [lastScrollY]);

  useEffect(() => {
    gsap.fromTo(
      navbarRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/manufacture", label: "Manufacture" },
    {
      label: "Products",
      dropdown: [
        { path: "/products/flanges", label: "Flanges" },
        { path: "/products/forged-pipe-fitting", label: "Forged Pipe Fitting" },
        { path: "/products/auto-parts", label: "Auto Parts" },
        { path: "/products/gears", label: "Gears" },
        {
          path: "/products/seamless-rolled-ring",
          label: "Seamless Rolled Ring",
        },
        { path: "/products/hammer-union", label: "Hammer Union" },
      ],
    },
    { path: "/quality-control", label: "Quality Control" },
    { path: "/plant-facilities", label: "Plant Facilities" },
    {
      label: "Investor",
      dropdown: [
        { path: "/investor", label: "Investors" },
        { path: "/investor/financials", label: "Financials" },
        { path: "/investor/shareholding", label: "Shareholding Information" },
      ],
    },
    { path: "/contact-us", label: "Contact" },
  ];

  return (
    <nav
      ref={navbarRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isNavbarVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        !isScrolled
          ? "bg-neutral-950/80 backdrop-blur-xl border-b border-white/10"
          : "bg-neutral-950/95 backdrop-blur-xl shadow-lg border-b border-white/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavigation("/")}
          >
            <div className="relative">
              <img
                src="https://www.tirupatiforge.com/images/logo.png"
                alt="Logo"
                className="h-16 sm:h-18 lg:h-20 transition-all duration-500 group-hover:scale-110 drop-shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-sky-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link, idx) => (
              <div key={idx} className="relative group">
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === idx ? null : idx)
                      }
                      className={`relative px-4 py-3 font-semibold text-sm tracking-wide transition-all duration-300 rounded-xl ${
                        location.pathname.includes(link.path)
                          ? "text-cyan-400 bg-neutral-900/30"
                          : "text-white hover:text-cyan-400 hover:bg-neutral-900/20"
                      }`}
                    >
                      {link.label}
                      <span className="ml-2 inline-block transition-transform duration-300 group-hover:rotate-180">
                        ▼
                      </span>
                    </button>
                    <div className="absolute left-0 top-full mt-2 min-w-[250px] bg-neutral-950/90 backdrop-blur-xl shadow-2xl rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform transition-all duration-500 invisible group-hover:visible scale-95 group-hover:scale-100 origin-top">
                      <div className="p-2">
                        {link.dropdown.map((item, itemIdx) => (
                          <button
                            key={item.path}
                            onClick={() => handleNavigation(item.path)}
                            className="block w-full text-left px-6 py-4 text-white/80 hover:text-cyan-400 hover:bg-neutral-900/20 rounded-xl transition-all duration-300 hover:shadow-lg"
                            style={{ animationDelay: `${itemIdx * 50}ms` }}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className={`relative px-4 py-3 font-semibold text-sm tracking-wide transition-all duration-300 rounded-xl ${
                      location.pathname === link.path
                        ? "text-cyan-400 bg-neutral-900/30 shadow-md"
                        : "text-white hover:text-cyan-400 hover:bg-neutral-900/20 hover:shadow-md"
                    }`}
                  >
                    {link.label}
                    {location.pathname === link.path && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full"></div>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative p-3 rounded-2xl text-white hover:bg-neutral-900/20 transition-all duration-300 hover:shadow-lg"
            >
              <div
                className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1" : ""
                }`}
              ></div>
              <div
                className={`w-6 h-0.5 bg-current my-1 transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              ></div>
              <div
                className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1" : ""
                }`}
              ></div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-neutral-950/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden mb-6">
            <div className="p-4">
              {navLinks.map((link, idx) => (
                <div key={idx} className="mb-2">
                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setOpenDropdown(openDropdown === idx ? null : idx)
                        }
                        className="w-full text-left px-6 py-4 font-semibold text-white hover:bg-neutral-900/20 rounded-xl transition-all duration-300 flex items-center justify-between"
                      >
                        {link.label}
                        <span
                          className={`transition-transform duration-300 ${
                            openDropdown === idx ? "rotate-180" : ""
                          }`}
                        >
                          ▼
                        </span>
                      </button>
                      {openDropdown === idx && (
                        <div className="pl-6 space-y-2">
                          {link.dropdown.map((item) => (
                            <button
                              key={item.path}
                              onClick={() => handleNavigation(item.path)}
                              className="block w-full text-left px-6 py-3 text-white/80 hover:text-cyan-400 hover:bg-neutral-900/20 rounded-xl transition-all duration-300"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => handleNavigation(link.path)}
                      className={`w-full text-left px-6 py-4 font-semibold rounded-xl transition-all duration-300 ${
                        location.pathname === link.path
                          ? "text-cyan-400 bg-neutral-900/30 shadow-md"
                          : "text-white hover:text-cyan-400 hover:bg-neutral-900/20"
                      }`}
                    >
                      {link.label}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
