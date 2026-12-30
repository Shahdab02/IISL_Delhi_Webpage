import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Moon, Sun } from "lucide-react";
import logo from "../../assets/optimized/logo.jpg";
import { courses } from "../../Pages/Course/courseData";
import { serviceCategories } from "../../Pages/TechService/serviceData";

const Navbar = ({ isDarkMode, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const scrollFrame = useRef(null);
  const navRef = useRef(null);

  const location = useLocation();

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Navbar links
  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Digital Agency",
      path: "/tech-service",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Why Us",
      path: "/why-us",
    },
    {
      name: "Courses",
      path: "/courses",
    },
    {
      name: "Media",
      path: "/media",
    },
    {
      name: "Contact",
      path: "/contact",
    },
    {
      name: "Careers",
      path: "/careers",
    },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (scrollFrame.current !== null) return;

      scrollFrame.current = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        scrollFrame.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrame.current !== null) {
        window.cancelAnimationFrame(scrollFrame.current);
        scrollFrame.current = null;
      }
    };
  }, []);

  return (
    <nav
      ref={navRef}
      onMouseLeave={() => setOpenDropdown(null)}
      className={`
        sticky top-0 left-0 w-full z-50 transition-all duration-300 border-b border-slate-200/60
        ${
          isScrolled
            ? "bg-white/95 shadow-md py-2.5 backdrop-blur-sm"
            : "bg-[#f3f3f3]/95 py-3 backdrop-blur-sm"
        }
      `}
    >
      <div className="max-w-375 mx-auto px-4 md:px-2 lg:px-3">
        <div className="flex items-center justify-between gap-6">

          {/* ================= LOGO ================= */}
          <Link
            to="/"
            onClick={() => setOpenDropdown(null)}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src={logo}
              alt="IISL"
              width="300"
              height="300"
              fetchPriority="high"
              className="h-14 w-auto object-contain"
            />
            <div className="hidden sm:block leading-tight">
              <div className="navbar-brand-title text-[2rem] font-black tracking-tight text-[#082657]">
                IISL
              </div>
              <div className="navbar-brand-caption text-[10px] uppercase tracking-[0.22em] text-[#356ba8] font-semibold">
                Training Institute + Digital Agency
              </div>
            </div>
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <div className="hidden md:flex items-center justify-center flex-1 gap-7 lg:gap-9 text-[#082657]">

            {navLinks.map((link) => {
              const dropdownType =
                link.name === "Digital Agency"
                  ? "services"
                  : link.name === "Courses"
                    ? "courses"
                    : null;
              const isActive =
                dropdownType === "services"
                  ? location.pathname.startsWith("/tech-service")
                  : dropdownType === "courses"
                    ? location.pathname.startsWith("/courses")
                    : location.pathname === link.path;

              if (dropdownType) {
                const isOpen = openDropdown === dropdownType;

                return (
                  <button
                    key={link.name}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${dropdownType}-menu`}
                    onMouseEnter={() => setOpenDropdown(dropdownType)}
                    onFocus={() => setOpenDropdown(dropdownType)}
                    onClick={() => setOpenDropdown(dropdownType)}
                    className={`group relative inline-flex items-center gap-1 font-medium text-[15px] transition-all duration-300 ${
                      isActive
                        ? "text-[#082657] font-semibold"
                        : "text-[#082657]/80 hover:text-[#082657]"
                    }`}
                  >
                    {link.name}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span
                      className={`absolute left-0 -bottom-2 h-0.5 bg-[#082657] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpenDropdown(null)}
                  className={`
                    group relative
                    font-medium
                    text-[15px]
                    transition-all duration-300
                    ${
                      isActive
                        ? "text-[#082657] font-semibold"
                        : "text-[#082657]/80 hover:text-[#082657]"
                    }
                  `}
                >
                  {link.name}

                  <span
                    className={`
                      absolute
                      left-0
                      -bottom-2
                      h-0.5
                      bg-[#082657]
                      transition-all duration-300
                      ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }
                    `}
                  ></span>
                </Link>
              );
            })}
            <a
              href="https://blog.iisldelhi.com/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpenDropdown(null)}
              className="font-medium text-[15px] text-[#082657]/80 transition-all duration-300 hover:text-[#082657]"
            >
              Blog
            </a>

          </div>

          {/* ================= DESKTOP BUTTON ================= */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#082657] shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D91]"
            >
              {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <Link
              to="/admission"
              onClick={() => setOpenDropdown(null)}
              className="
                px-7 py-3
                rounded-full
                bg-[#0B3D91]
                text-white
                text-sm
                font-bold
                shadow-md
                hover:bg-[#093678]
                hover:shadow-lg
                transition-all duration-300
              "
            >
              Admission
            </Link>

          </div>

          {/* ================= MOBILE BUTTON ================= */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
              className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#082657] shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D91]"
            >
              {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden"
              aria-label="Open menu"
            >
              <span className="text-4xl">☰</span>
            </button>
          </div>

        </div>
      </div>

      {openDropdown === "services" && (
        <div
          id="digital-agency-menu"
          className="absolute left-1/2 top-full z-50 w-[min(94vw,1200px)] -translate-x-1/2 rounded-b-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
                Digital Agency
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#071b38]">
                Explore our services
              </h2>
            </div>
            <Link
              to="/tech-service"
              onClick={() => setOpenDropdown(null)}
              className="text-sm font-bold text-[#0B3D91] hover:underline"
            >
              View all services
            </Link>
          </div>
          <div className="grid max-h-[65vh] gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((service) => (
              <Link
                key={service.slug}
                to={`/tech-services/${service.slug}`}
                onClick={() => setOpenDropdown(null)}
                className="rounded-xl px-4 py-3 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-[#0B3D91]"
              >
                <span className="block font-semibold text-[#071b38]">
                  {service.title}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {service.category}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
      {openDropdown === "courses" && (
        <div
          id="courses-menu"
          className="absolute left-1/2 top-full z-50 w-[min(94vw,1200px)] -translate-x-1/2 rounded-b-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
                IISL Courses
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#071b38]">
                Explore our courses
              </h2>
            </div>
            <Link
              to="/courses"
              onClick={() => setOpenDropdown(null)}
              className="text-sm font-bold text-[#0B3D91] hover:underline"
            >
              View all courses
            </Link>
          </div>
          <div className="grid max-h-[65vh] gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Link
                key={course.slug}
                to={`/courses/${course.slug}`}
                onClick={() => setOpenDropdown(null)}
                className="rounded-xl px-4 py-3 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-[#0B3D91]"
              >
                <span className="block font-semibold text-[#071b38]">
                  {course.title}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {course.duration} · {course.level}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`
          fixed
          top-0
          left-0
          w-full
          h-screen
          bg-white
          z-50
          flex
          flex-col
          items-center
          justify-start
          gap-5
          overflow-y-auto
          px-6
          pb-10
          pt-24
          transition-all
          duration-500
          ${
            isMenuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* Close Button */}
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-6 right-6"
          aria-label="Close menu"
        >
          <span className="text-2xl">✕</span>
        </button>

        {/* Mobile Logo */}
        <Link
          to="/"
          onClick={() => {
            setIsMenuOpen(false);
            setOpenDropdown(null);
          }}
          className="absolute top-5 left-5"
        >
          <img
            src={logo}
            alt="IISL"
            width="300"
            height="300"
            loading="lazy"
            decoding="async"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Mobile Links */}
        {navLinks.map((link) => {
          const dropdownType =
            link.name === "Digital Agency"
              ? "services"
              : link.name === "Courses"
                ? "courses"
                : null;
          const isActive =
            dropdownType === "services"
              ? location.pathname.startsWith("/tech-service")
              : dropdownType === "courses"
                ? location.pathname.startsWith("/courses")
                : location.pathname === link.path;

          if (dropdownType) {
            const isOpen = openDropdown === dropdownType;
            const options =
              dropdownType === "services" ? serviceCategories : courses;
            const overviewPath =
              dropdownType === "services" ? "/tech-service" : "/courses";
            const detailPath =
              dropdownType === "services" ? "/tech-services" : "/courses";

            return (
              <div key={link.name} className="w-full max-w-sm">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-${dropdownType}-menu`}
                  onClick={() =>
                    setOpenDropdown((currentMenu) =>
                      currentMenu === dropdownType ? null : dropdownType,
                    )
                  }
                  className={`flex w-full items-center justify-center gap-2 text-lg font-semibold transition-colors ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-800 hover:text-blue-600"
                  }`}
                >
                  {link.name}
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`mobile-${dropdownType}-menu`}
                    className="mt-3 max-h-[45vh] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-2"
                  >
                    <Link
                      to={overviewPath}
                      onClick={() => {
                        setOpenDropdown(null);
                        setIsMenuOpen(false);
                      }}
                      className="block rounded-lg px-3 py-2 text-sm font-bold text-[#0B3D91] hover:bg-blue-50"
                    >
                      {dropdownType === "services"
                        ? "All Digital Services"
                        : "All Courses"}
                    </Link>
                    {options.map((option) => (
                      <Link
                        key={option.slug}
                        to={`${detailPath}/${option.slug}`}
                        onClick={() => {
                          setOpenDropdown(null);
                          setIsMenuOpen(false);
                        }}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-[#0B3D91]"
                      >
                        <span className="block">{option.title}</span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {dropdownType === "services"
                            ? option.category
                            : `${option.duration} · ${option.level}`}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => {
                setIsMenuOpen(false);
                setOpenDropdown(null);
              }}
              className={`
                text-lg
                font-semibold
                transition-all
                ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-800 hover:text-blue-600"
                }
              `}
            >
              {link.name}
            </Link>
          );
        })}
        <a
          href="https://blog.iisldelhi.com/"
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            setIsMenuOpen(false);
            setOpenDropdown(null);
          }}
          className="text-lg font-semibold text-gray-800 transition-all hover:text-blue-600"
        >
          Blog
        </a>

        {/* Mobile Admission Button */}
        <Link
          to="/admission"
          onClick={() => {
            setIsMenuOpen(false);
            setOpenDropdown(null);
          }}
          className="
            mt-2
            px-2
            py-3
            rounded-full
            bg-blue-600
            text-white
            font-semibold
            shadow-lg
            hover:bg-blue-700
            transition-all
          "
        >
          Admission
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;
