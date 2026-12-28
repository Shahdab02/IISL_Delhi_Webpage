import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";

import Topbar from "./Component/Topbar/Topbar";
import Navbar from "./Component/Navbar/Navbar";
import Footer from "./Component/Footer/Footer";
import Home from "./Pages/Home/Home";
import { getCourseBySlug } from "./Pages/Course/courseData";

const About = lazy(() => import("./Pages/About/About"));
const Course = lazy(() => import("./Pages/Course/Course"));
const CourseDetail = lazy(() => import("./Pages/Course/CourseDetail"));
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
    const courseSlug = location.pathname.startsWith("/courses/")
      ? location.pathname.slice("/courses/".length)
      : "";
    const course = getCourseBySlug(courseSlug);
    const metadata = course
      ? {
          title: `${course.title} Course in Delhi | IISL`,
          description: `${course.overview} Explore the ${course.duration} course roadmap, syllabus, practical projects and career directions at IISL Delhi.`,
          keywords: `${course.title} course Delhi, ${course.title} syllabus, ${course.title} career opportunities, IISL Delhi`,
        }
      : pageMetadata[location.pathname] ?? pageMetadata["/"];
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
            <Route path="/courses/:slug" element={<CourseDetail />} />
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
