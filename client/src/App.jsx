import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import { MessageSquareText } from "lucide-react";

import Topbar from "./Component/Topbar/Topbar";
import Navbar from "./Component/Navbar/Navbar";
import Footer from "./Component/Footer/Footer";
import Home from "./Pages/Home/Home";

const About = lazy(() => import("./Pages/About/About"));
const Course = lazy(() => import("./Pages/Course/Course"));
const Admission = lazy(() => import("./Pages/Admission/Admission"));
const Contact = lazy(() => import("./Pages/Contact/Contact"));
const WhyUs = lazy(() => import("./Pages/WhyUs/WhyUs"));
const Media = lazy(() => import("./Pages/Media/Media"));
const TechService = lazy(() => import("./Pages/TechService/TechService"));
const Careers = lazy(() => import("./Pages/Careers/Careers"));

const pageMetadata = {
  "/": {
    title: "IISL Delhi | Computer Courses & Digital Agency in Rohini",
    description:
      "IISL Delhi offers practical computer, digital marketing and language courses in Rohini, plus website development, SEO, Google Ads and social media services for businesses.",
    keywords:
      "IISL Delhi, training institute in Rohini, computer courses Delhi, digital marketing course, web development course, digital agency in Delhi",
  },
  "/about": {
    title: "About IISL Delhi | Training Institute & Digital Agency",
    description:
      "Learn about IISL Delhi's practical training, career-focused courses and digital agency services for businesses in Rohini and across Delhi.",
    keywords:
      "about IISL Delhi, institute in Rohini, digital agency Delhi, skills training institute, Indian Institute of Skills and Languages",
  },
  "/why-us": {
    title: "Why Choose IISL Delhi | Practical Courses in Rohini",
    description:
      "Discover IISL's practical learning, trainer guidance, career-focused courses and student support in Rohini, Delhi.",
    keywords:
      "why choose IISL Delhi, best computer institute Rohini, practical training Delhi, career courses Rohini, student support",
  },
  "/courses": {
    title: "Computer, Digital Marketing & Language Courses | IISL Delhi",
    description:
      "Explore computer, digital marketing, web development, English, German and French courses at IISL in Rohini, Delhi.",
    keywords:
      "computer course in Rohini, digital marketing course Delhi, web development course Delhi, English speaking course, German course Delhi, French course Delhi",
  },
  "/admission": {
    title: "IISL Delhi Admissions | Apply for Courses in Rohini",
    description:
      "Check the IISL admission process and enquire about computer, digital marketing, web development and language courses in Rohini.",
    keywords:
      "IISL admission, course admission Delhi, computer course admission Rohini, institute admission Delhi",
  },
  "/contact": {
    title: "Contact IISL Delhi | Institute in Rohini Sector 23",
    description:
      "Contact IISL Delhi for courses, admissions or digital agency services. Visit our institute at 647 Gram Sabha, Rohini Sector 23.",
    keywords:
      "IISL Delhi contact, institute in Rohini Sector 23, computer institute near me, digital agency contact Delhi",
  },
  "/media": {
    title: "IISL Delhi Gallery | Campus, Courses & Student Activities",
    description:
      "View IISL Delhi campus photos, classroom activities, workshops and student moments from Rohini.",
    keywords:
      "IISL Delhi photos, institute gallery Rohini, campus photos Delhi, student activities",
  },
  "/tech-service": {
    title: "SEO & Digital Marketing Agency in Delhi | IISL Digital",
    description:
      "Website development, local SEO, Google and Meta Ads, e-commerce management and social media marketing services for businesses in Delhi.",
    keywords:
      "SEO agency in Delhi, digital marketing agency Delhi, website development Delhi, Google Ads agency Delhi, Meta Ads agency Delhi, social media marketing Delhi, e-commerce website development",
  },
  "/careers": {
    title: "Careers at IISL Delhi | Job Openings in Rohini",
    description:
      "Explore career opportunities at IISL Delhi across teaching, admissions, operations and digital marketing.",
    keywords:
      "IISL careers, jobs in Rohini Delhi, digital marketing jobs Delhi, teaching jobs Delhi",
  },
};

function AppContent() {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const metadata = pageMetadata[location.pathname] ?? pageMetadata["/"];
    const pageUrl = new URL(location.pathname, window.location.origin).href;
    const description = document.querySelector('meta[name="description"]');
    const keywords = document.querySelector('meta[name="keywords"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const openGraphTitle = document.querySelector('meta[property="og:title"]');
    const openGraphDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    const openGraphUrl = document.querySelector('meta[property="og:url"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector(
      'meta[name="twitter:description"]',
    );

    document.title = metadata.title;
    description?.setAttribute("content", metadata.description);
    keywords?.setAttribute("content", metadata.keywords ?? "");
    canonical?.setAttribute("href", pageUrl);
    openGraphTitle?.setAttribute("content", metadata.title);
    openGraphDescription?.setAttribute("content", metadata.description);
    openGraphUrl?.setAttribute("content", pageUrl);
    twitterTitle?.setAttribute("content", metadata.title);
    twitterDescription?.setAttribute("content", metadata.description);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    const contentSections = document.querySelectorAll(
      "main.flex-1 section, main.flex-1 article",
    );
    const revealTargets = Array.from(contentSections).filter(
      (element) => !element.matches("section") || !element.querySelector("article"),
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    revealTargets.forEach((element) => {
      const siblings = Array.from(element.parentElement?.children ?? []);
      const siblingIndex = siblings
        .filter((sibling) => sibling.matches("article"))
        .indexOf(element);

      if (siblingIndex >= 0) {
        element.style.transitionDelay = `${Math.min(siblingIndex, 5) * 80}ms`;
      }

      element.classList.add("content-reveal");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      revealTargets.forEach((element) => {
        element.classList.remove("content-reveal", "is-visible");
        element.style.removeProperty("transition-delay");
      });
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />
      <Navbar
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((currentMode) => !currentMode)}
      />

      <main className="flex-1">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Agency-service" element={<TechService />} />
            <Route path="/tech-service" element={<TechService />} />
            <Route path="/about" element={<About />} />
            <Route path="/why-us" element={<WhyUs />} />
            <Route path="/courses" element={<Course />} />
            <Route path="/media" element={<Media />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      <div className="fixed bottom-3 left-3 right-3 z-50 flex items-end justify-between sm:bottom-5 sm:left-4 sm:right-4">
        <a
          href="https://wa.me/919310772538?text=Hello%20IISL%2C%20I%27d%20like%20to%20know%20more."
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with IISL on WhatsApp"
          title="Chat with IISL on WhatsApp"
          className="whatsapp-float-action inline-flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white/90 bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,.38)] transition hover:-translate-y-1 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-14 sm:w-14 sm:border-4"
        >
          <svg
            viewBox="0 0 32 32"
            width="23"
            height="23"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M16.05 3.25A12.66 12.66 0 0 0 5.1 22.5L3.2 28.75l6.4-1.86A12.7 12.7 0 1 0 16.05 3.25Zm0 22.75a10.05 10.05 0 0 1-5.12-1.4l-.37-.22-3.8 1.1 1.12-3.7-.24-.38a10.08 10.08 0 1 1 8.41 4.6Zm5.52-7.54c-.3-.15-1.79-.88-2.07-.98-.28-.1-.48-.15-.69.15-.2.3-.79.98-.97 1.18-.18.2-.36.23-.66.08-.3-.15-1.27-.47-2.42-1.49-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.14-.14.3-.36.46-.54.15-.18.2-.3.3-.51.1-.2.05-.38-.02-.53-.08-.15-.69-1.66-.94-2.28-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.3-1.07 1.05-1.07 2.55 0 1.5 1.1 2.95 1.25 3.15.15.2 2.16 3.3 5.24 4.63.73.32 1.3.51 1.75.65.73.23 1.4.2 1.93.12.59-.09 1.79-.73 2.04-1.44.25-.71.25-1.32.18-1.44-.08-.13-.28-.2-.58-.36Z" />
          </svg>
        </a>
        <Link
          to="/contact"
          aria-label="Drop an enquiry"
          title="Drop an enquiry"
          className="quick-enquiry-action inline-flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-slate-100 bg-white text-[#082657] shadow-[0_8px_24px_rgba(15,23,42,.18)] transition hover:-translate-y-1 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D91] sm:h-14 sm:w-14 sm:border-4"
        >
          <MessageSquareText size={19} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
