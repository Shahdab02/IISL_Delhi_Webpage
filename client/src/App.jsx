import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";

import Topbar from "./Component/Topbar/Topbar";
import Navbar from "./Component/Navbar/Navbar";
import Footer from "./Component/Footer/Footer";
import Home from "./Pages/Home/Home";
import { getCourseBySlug } from "./Pages/Course/courseData";
import { getServiceBySlug } from "./Pages/TechService/serviceData";

const About = lazy(() => import("./Pages/About/About"));
const Course = lazy(() => import("./Pages/Course/Course"));
const CourseDetail = lazy(() => import("./Pages/Course/CourseDetail"));
const ServiceDetail = lazy(() => import("./Pages/TechService/ServiceDetail"));
const Admission = lazy(() => import("./Pages/Admission/Admission"));
const Contact = lazy(() => import("./Pages/Contact/Contact"));
const WhyUs = lazy(() => import("./Pages/WhyUs/WhyUs"));
const Media = lazy(() => import("./Pages/Media/Media"));
const TechService = lazy(() => import("./Pages/TechService/TechService"));
const Careers = lazy(() => import("./Pages/Careers/Careers"));
const PrivacyPolicy = lazy(() => import("./Pages/Legal/PrivacyPolicy"));
const TermsAndConditions = lazy(
  () => import("./Pages/Legal/TermsAndConditions"),
);

const pageMetadata = {
  "/": {
    title: "IISL Delhi | Training Institute & Digital Agency in Rohini",
    description:
      "Courses in computer, digital marketing, web development and languages at IISL, Rohini, Delhi. Websites, SEO, Google & Meta Ads and social media for businesses.",
    keywords:
      "IISL Delhi, training institute Rohini Delhi, computer institute Rohini, computer courses Rohini, digital marketing course Rohini, web development course Delhi, English German French courses Rohini, digital marketing agency Rohini, SEO agency Delhi, website development Delhi, Google Ads management Delhi, Meta Ads agency Delhi, e-commerce website development Delhi, social media marketing Delhi",
  },
  "/about": {
    title: "About IISL | Skills Institute & Digital Agency in Rohini",
    description:
      "Meet IISL, a practical skills and language training institute in Rohini, Delhi, and learn about IISL Digital's website, SEO, advertising and social media services.",
    keywords:
      "about IISL Delhi, Indian Institute of Skills and Languages, skills training institute Rohini, language institute Rohini Delhi, digital agency Rohini, IISL Digital Delhi",
  },
  "/why-us": {
    title: "Why Choose IISL? Practical Courses in Rohini, Delhi",
    description:
      "Explore practical computer, technology, digital marketing and language training at IISL, with trainer guidance and learner support in Rohini, Delhi.",
    keywords:
      "IISL training institute Rohini, practical computer training Rohini, career skills courses Delhi, digital marketing training Rohini, language classes Rohini Delhi, student support IISL",
  },
  "/courses": {
    title: "Computer, Digital & Language Courses in Rohini | IISL",
    description:
      "Explore computer, digital marketing, full stack web development, English, German and French courses at IISL's training institute in Rohini, Delhi.",
    keywords:
      "computer courses Rohini Delhi, basic computer course Rohini, digital marketing course Rohini, full stack web development course Delhi, English speaking classes Rohini, German language course Delhi, French language course Delhi, skills training institute Rohini",
  },
  "/admission": {
    title: "Course Admissions in Rohini, Delhi | IISL Training Institute",
    description:
      "Find out how to apply to IISL in Rohini, Delhi. Enquire about computer, digital marketing, web development, English, German and French courses.",
    keywords:
      "IISL course admission, training institute admission Rohini, computer course admission Delhi, digital marketing admission Rohini, web development course admission, language course admission Delhi",
  },
  "/contact": {
    title: "Contact IISL Delhi | Institute in Rohini Sector 23",
    description:
      "Contact IISL for course admissions or digital agency enquiries. Visit our training institute at 647 Gram Sabha, Rohini Sector 23, Delhi.",
    keywords:
      "IISL contact number, IISL address Rohini, training institute Rohini Sector 23, computer institute near Rohini Delhi, digital agency contact Rohini",
  },
  "/media": {
    title: "IISL Delhi Gallery | Campus, Courses & Student Activities",
    description:
      "View IISL Delhi campus photos, classroom activities, workshops and student moments from Rohini.",
    keywords:
      "IISL Delhi photos, institute gallery Rohini, campus photos Delhi, student activities",
  },
  "/tech-service": {
    title: "Digital Marketing & SEO Agency in Rohini, Delhi | IISL",
    description:
      "Grow your business with website development, local SEO, Google & Meta Ads, e-commerce and social media marketing from IISL Digital in Rohini, Delhi.",
    keywords:
      "digital marketing agency Rohini Delhi, SEO agency Rohini, local SEO services Delhi, website development Rohini, web design Delhi, Google Ads management Delhi, Meta Ads management Delhi, e-commerce website development Delhi, social media marketing agency Delhi, IISL Digital",
  },
  "/careers": {
    title: "Careers at IISL Delhi | Institute Jobs in Rohini",
    description:
      "Explore career opportunities at IISL Delhi across teaching, admissions, operations and digital marketing.",
    keywords:
      "IISL careers, jobs in Rohini Delhi, digital marketing jobs Delhi, teaching jobs Delhi",
  },
  "/privacy-policy": {
    title: "Privacy Policy | IISL Delhi",
    description:
      "Read how IISL handles information submitted through course, admission, career and digital agency enquiries.",
    keywords: "IISL privacy policy, IISL data privacy",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | IISL Delhi",
    description:
      "Review the terms for using the IISL website and information about course admissions and digital agency services.",
    keywords: "IISL terms and conditions, IISL website terms",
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
    const serviceSlug = location.pathname.startsWith("/tech-services/")
      ? location.pathname.slice("/tech-services/".length)
      : "";
    const service = getServiceBySlug(serviceSlug);
    const metadata = course
      ? {
          title: `${course.title} Course in Rohini, Delhi | IISL`,
          description: `${course.overview} Explore the ${course.duration} course roadmap, syllabus, practical projects and career directions at IISL Delhi.`,
          keywords: `${course.title} course Rohini, ${course.title} course Delhi, ${course.title} syllabus, ${course.title} course duration, ${course.title} career opportunities, training institute Rohini, IISL Delhi`,
        }
      : service
        ? {
            title: `${service.title} Services in Rohini, Delhi | IISL`,
            description: service.description,
            keywords: `${service.title}, ${service.title} Rohini Delhi, IISL Digital`,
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
            <Route path="/tech-service" element={<TechService />} />
            <Route
              path="/tech-services/:slug"
              element={<ServiceDetail />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/why-us" element={<WhyUs />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
            <Route path="/courses" element={<Course />} />
            <Route path="/media" element={<Media />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />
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
