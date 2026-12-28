// import { useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   CheckCircle2,
//   Clock3,
//   Laptop,
//   MessageCircle,
//   Search,
//   Sparkles,
//   Users,
//   BriefcaseBusiness,
//   GraduationCap,
//   X,
// } from "lucide-react";
// import { courses } from "./courseData";

// const Courses = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedLevel, setSelectedLevel] = useState("All");

//   const whatsappNumber = "919310772538";

//   const filteredCourses = useMemo(() => {
//     return courses.filter((course) => {
//       const search = searchTerm.toLowerCase().trim();

//       const matchesSearch =
//         course.title.toLowerCase().includes(search) ||
//         course.description.toLowerCase().includes(search) ||
//         course.skills.some((skill) => skill.toLowerCase().includes(search));

//       const matchesLevel =
//         selectedLevel === "All" || course.level === selectedLevel;

//       return matchesSearch && matchesLevel;
//     });
//   }, [searchTerm, selectedLevel]);

//   const handleEnquiry = (courseName) => {
//     const message = `Hello IISL, I want to enquire about the ${courseName} course. Please share the admission and placement support details.`;

//     window.open(
//       `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
//       "_blank",
//     );
//   };

//   const clearFilters = () => {
//     setSearchTerm("");
//     setSelectedLevel("All");
//   };

//   return (
//     <div className="min-h-screen overflow-hidden bg-slate-50">
//       {/* =====================================================
//           HERO
//       ====================================================== */}
//       <section className="relative overflow-hidden bg-[#071b38]">
//         <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#0B3D91]/40 blur-3xl" />

//         <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

//         <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

//         {/* Grid */}
//         <div className="absolute inset-0 opacity-[0.06]">
//           <div
//             className="h-full w-full"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
//               backgroundSize: "45px 45px",
//             }}
//           />
//         </div>

//         <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
//           <div className="mx-auto max-w-4xl text-center">
//             {/* Badge */}
//             <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
//               <Sparkles size={17} className="text-orange-300" />
//               Learn • Practice • Grow • Get Career Support
//             </div>

//             {/* Heading */}
//             <h1 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
//               Explore Our
//               <span className="block bg-linear-to-r from-blue-300 via-white to-orange-300 bg-clip-text text-transparent">
//                 Professional Courses
//               </span>
//             </h1>

//             <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
//               Start from the basics and progress toward advanced skills with
//               practical learning and placement support.
//             </p>

//             {/* Stats */}
//             <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-4">
//               <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
//                 <p className="text-3xl font-black text-white">
//                   {courses.length}+
//                 </p>
//                 <p className="mt-1 text-sm text-blue-100">
//                   Professional Courses
//                 </p>
//               </div>

//               <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
//                 <p className="text-3xl font-black text-white">Beginner</p>
//                 <p className="mt-1 text-sm text-blue-100">Friendly Learning</p>
//               </div>

//               <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
//                 <p className="text-3xl font-black text-white">Advanced</p>
//                 <p className="mt-1 text-sm text-blue-100">Career Skills</p>
//               </div>

//               <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
//                 <p className="text-3xl font-black text-white">100%</p>
//                 <p className="mt-1 text-sm text-blue-100">Placement Support</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 right-0 h-8 rounded-t-[50%] bg-slate-50" />
//       </section>

//       {/* =====================================================
//           PLACEMENT SUPPORT
//       ====================================================== */}
//       <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-6 lg:px-8">
//         <div className="relative overflow-hidden rounded-[30px] border border-[#0B3D91]/10 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
//           <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#0B3D91]/5 blur-3xl" />

//           <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
//             <div>
//               <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-600">
//                 <BriefcaseBusiness size={17} />
//                 Career & Placement Support
//               </div>

//               <h2 className="mt-4 text-2xl font-black text-[#071b38] sm:text-3xl">
//                 100% Placement Support
//               </h2>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
//                 Get career guidance, interview preparation, resume support,
//                 job-search assistance, and placement-oriented preparation after
//                 completing your course.
//               </p>

//               <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
//                 {[
//                   "Resume Building",
//                   "Interview Preparation",
//                   "Career Guidance",
//                   "Job Assistance",
//                 ].map((item) => (
//                   <div
//                     key={item}
//                     className="flex items-center gap-2 text-sm font-semibold text-slate-700"
//                   >
//                     <CheckCircle2
//                       size={18}
//                       className="shrink-0 text-amber-500"
//                     />
//                     {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-[#0B3D91]/10 text-[#0B3D91] lg:h-28 lg:w-28">
//               <BriefcaseBusiness size={45} />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =====================================================
//           COURSE INTRO
//       ====================================================== */}
//       <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 lg:px-8">
//         <div className="max-w-2xl">
//           <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
//             Our Courses
//           </span>

//           <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b38] sm:text-4xl">
//             Find the right course for your goals
//           </h2>

//           <p className="mt-4 text-base leading-7 text-slate-600">
//             Search by course name or skill and filter courses according to your
//             current learning level.
//           </p>
//         </div>
//       </section>

//       {/* =====================================================
//           SEARCH + FILTER
//       ====================================================== */}
//       <section className="sticky top-0 z-30 mx-auto mt-8 max-w-7xl px-5 sm:px-6 lg:px-8">
//         <div className="course-filter-panel rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg shadow-slate-200/40 backdrop-blur-md">
//           <div className="flex flex-col gap-4 lg:flex-row">
//             {/* Search */}
//             <div className="relative flex-1">
//               <Search
//                 size={20}
//                 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//               />

//               <input
//                 type="text"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 placeholder="Search courses, skills..."
//                 className="course-search-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-11 text-sm font-medium text-slate-700 outline-none transition focus:border-[#0B3D91] focus:bg-white focus:ring-4 focus:ring-[#0B3D91]/10"
//               />

//               {searchTerm && (
//                 <button
//                   onClick={() => setSearchTerm("")}
//                   className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-200 text-slate-500 transition hover:bg-slate-300"
//                 >
//                   <X size={15} />
//                 </button>
//               )}
//             </div>

//             {/* Level Filter */}
//             <div className="flex flex-wrap gap-2">
//               {["All", "Beginner", "Intermediate", "Advanced"].map((level) => (
//                 <button
//                   key={level}
//                   onClick={() => setSelectedLevel(level)}
//                   className={`course-level-filter rounded-xl px-4 py-3 text-sm font-bold transition-all ${
//                     selectedLevel === level
//                       ? "bg-[#0B3D91] text-white shadow-md shadow-[#0B3D91]/20"
//                       : "bg-slate-100 text-slate-600 hover:bg-slate-200"
//                   }`}
//                 >
//                   {level}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Results */}
//           <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
//             <p className="text-sm font-semibold text-slate-500">
//               Showing{" "}
//               <span className="font-black text-[#0B3D91]">
//                 {filteredCourses.length}
//               </span>{" "}
//               {filteredCourses.length === 1 ? "course" : "courses"}
//             </p>

//             {(searchTerm || selectedLevel !== "All") && (
//               <button
//                 onClick={clearFilters}
//                 className="text-sm font-bold text-[#0B3D91] hover:underline"
//               >
//                 Clear filters
//               </button>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* =====================================================
//           COURSE GRID
//       ====================================================== */}
//       <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
//         {filteredCourses.length > 0 ? (
//           <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
//             {filteredCourses.map((course, index) => (
//               <article
//                 key={course.title}
//                 className="group relative flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#0B3D91]/20 hover:shadow-2xl"
//               >
//                 {course.image && (
//                   <img
//                     src={course.image}
//                     alt={course.imageAlt}
//                     loading="lazy"
//                     decoding="async"
//                     className="aspect-[2.74/1] w-full bg-white object-contain"
//                   />
//                 )}
//                 {/* Accent */}
//                 <div className="h-1.5 w-full bg-linear-to-r from-[#0B3D91] via-blue-500 to-orange-400" />

//                 <div className="flex flex-1 flex-col p-6 sm:p-7">
//                   {/* Header */}
//                   <div className="flex items-start justify-between gap-4">
//                     <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B3D91]/10 text-[#0B3D91] transition-all duration-300 group-hover:bg-[#0B3D91] group-hover:text-white">
//                       <Laptop size={27} />
//                     </div>

//                     <span
//                       className={`rounded-full px-3 py-1.5 text-xs font-bold ${
//                         course.level === "Advanced"
//                           ? "bg-orange-50 text-orange-600"
//                           : course.level === "Intermediate"
//                             ? "bg-blue-50 text-blue-600"
//                             : "bg-amber-50 text-amber-600"
//                       }`}
//                     >
//                       {course.level}
//                     </span>
//                   </div>

//                   {/* Number */}
//                   <div className="mt-6 flex items-center gap-2">
//                     <span className="text-xs font-bold tracking-widest text-[#0B3D91]">
//                       COURSE
//                     </span>

//                     <span className="text-xs font-bold text-slate-300">
//                       #{String(index + 1).padStart(2, "0")}
//                     </span>

//                     <span className="h-px flex-1 bg-slate-100" />
//                   </div>

//                   {/* Title */}
//                   <h3 className="mt-3 text-2xl font-black leading-tight text-[#071b38] transition-colors duration-300 group-hover:text-[#0B3D91]">
//                     {course.title}
//                   </h3>

//                   {/* Description */}
//                   <p className="mt-4 text-sm leading-6 text-slate-600">
//                     {course.description}
//                   </p>

//                   {/* Duration */}
//                   <div className="mt-6 flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
//                     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0B3D91] shadow-sm">
//                       <Clock3 size={19} />
//                     </div>

//                     <div>
//                       <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
//                         Course Duration
//                       </p>

//                       <p className="mt-0.5 text-sm font-bold text-slate-700">
//                         {course.duration}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Skills */}
//                   <div className="mt-6">
//                     <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
//                       What You Will Learn
//                     </p>

//                     <div className="flex flex-wrap gap-2">
//                       {course.skills.map((skill) => (
//                         <span
//                           key={skill}
//                           className="inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600"
//                         >
//                           <CheckCircle2
//                             size={13}
//                             className="text-amber-500"
//                           />
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Placement Support */}
//                   <div className="mt-6 flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2.5">
//                     <BriefcaseBusiness size={17} className="text-amber-600" />

//                     <span className="text-xs font-bold text-amber-700">
//                       100% Placement Support
//                     </span>
//                   </div>

//                   {/* CTA */}
//                   <div className="mt-auto pt-7">
//                     <Link
//                       to={`/courses/${course.slug}`}
//                       className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#0B3D91]/20 px-5 py-3 text-sm font-bold text-[#0B3D91] transition hover:border-[#0B3D91] hover:bg-[#0B3D91]/5"
//                     >
//                       View course details
//                       <ArrowRight size={17} />
//                     </Link>
//                     <button
//                       onClick={() => handleEnquiry(course.title)}
//                       className="group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3D91] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0B3D91]/20 transition-all duration-300 hover:bg-[#093678] hover:shadow-lg"
//                     >
//                       <MessageCircle size={18} />
//                       Enquire Now
//                       <ArrowRight
//                         size={17}
//                         className="transition-transform duration-300 group-hover/btn:translate-x-1"
//                       />
//                     </button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         ) : (
//           /* No Results */
//           <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//               <Search size={28} />
//             </div>

//             <h3 className="mt-5 text-2xl font-black text-[#071b38]">
//               No courses found
//             </h3>

//             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
//               Try another course name, skill, or remove the selected filter.
//             </p>

//             <button
//               onClick={clearFilters}
//               className="mt-6 rounded-xl bg-[#0B3D91] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#093678]"
//             >
//               View All Courses
//             </button>
//           </div>
//         )}
//       </section>

//       {/* =====================================================
//           WHY LEARN WITH US
//       ====================================================== */}
//       <section className="border-y border-slate-200 bg-white">
//         <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
//           <div className="mx-auto max-w-2xl text-center">
//             <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
//               Learning Support
//             </span>

//             <h2 className="mt-3 text-3xl font-black text-[#071b38] sm:text-4xl">
//               More than just a course
//             </h2>

//             <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
//               Learn practical skills and prepare yourself for real-world
//               opportunities with dedicated career support.
//             </p>
//           </div>

//           <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {[
//               {
//                 icon: GraduationCap,
//                 title: "Beginner Friendly",
//                 text: "Start learning from the fundamentals.",
//               },
//               {
//                 icon: Laptop,
//                 title: "Practical Learning",
//                 text: "Focus on useful skills and hands-on practice.",
//               },
//               {
//                 icon: Users,
//                 title: "Career Guidance",
//                 text: "Get guidance for your professional journey.",
//               },
//               {
//                 icon: BriefcaseBusiness,
//                 title: "Placement Support",
//                 text: "Receive placement-oriented career assistance.",
//               },
//             ].map((item) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.title}
//                   className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
//                 >
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B3D91]/10 text-[#0B3D91]">
//                     <Icon size={23} />
//                   </div>

//                   <h3 className="mt-5 text-lg font-black text-[#071b38]">
//                     {item.title}
//                   </h3>

//                   <p className="mt-2 text-sm leading-6 text-slate-500">
//                     {item.text}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* =====================================================
//           FINAL CTA
//       ====================================================== */}
//       <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
//         <div className="relative overflow-hidden rounded-[32px] bg-[#071b38] px-6 py-14 text-center shadow-2xl sm:px-10 lg:px-16">
//           <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#0B3D91]/40 blur-3xl" />

//           <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-orange-400/20 blur-3xl" />

//           <div className="relative">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-orange-300 backdrop-blur-md">
//               <Sparkles size={27} />
//             </div>

//             <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-black text-white sm:text-4xl">
//               Start your learning journey today
//             </h2>

//             <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
//               Choose your course, develop practical skills, and get career
//               guidance with our placement support.
//             </p>

//             <button
//               onClick={() => {
//                 const message =
//                   "Hello IISL, I want to know more about your courses, admission process and placement support.";

//                 window.open(
//                   `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
//                     message,
//                   )}`,
//                   "_blank",
//                 );
//               }}
//               className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B3D91] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
//             >
//               <MessageCircle size={19} />
//               Talk to Us on WhatsApp
//               <ArrowRight size={18} />
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Courses;

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Clock3,
  GraduationCap,
  Laptop,
  MessageCircle,
  Search,
  Sparkles,
  X,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { courses } from "./courseData";

const WHATSAPP = "919310772538";
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

const openWhatsApp = (courseName = "") => {
  const message = courseName
    ? `Hello IISL, I want to enquire about the ${courseName} course. Please share the syllabus, fees, batch schedule and admission details.`
    : "Hello IISL, I want to know more about your courses, fees and admission process.";
  window.open(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
};

const highlights = [
  {
    icon: Laptop,
    title: "Practical learning",
    text: "Build useful skills through guided practice.",
  },
  {
    icon: Users,
    title: "Personal guidance",
    text: "Get support as you progress through your course.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career assistance",
    text: "Resume, interview and job-search guidance.",
  },
];

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");

  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return courses.filter((course) => {
      const searchable = [
        course.title,
        course.description,
        course.level,
        course.duration,
        ...(course.skills || []),
      ]
        .join(" ")
        .toLowerCase();
      return (
        searchable.includes(query) &&
        (selectedLevel === "All" || course.level === selectedLevel)
      );
    });
  }, [searchTerm, selectedLevel]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedLevel("All");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fc] text-slate-900">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071b38]">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=85"
          alt="Students learning together in a modern education environment"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#06152c] via-[#092c59]/95 to-[#071b38]/90" />
        <div className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-20 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:pb-32 lg:pt-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-blue-100 backdrop-blur">
              <Sparkles size={15} className="text-orange-300" /> Learn today.
              Build tomorrow.
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Skills that move
              <span className="block bg-gradient-to-r from-sky-300 via-white to-orange-300 bg-clip-text text-transparent">
                your future forward.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/90 sm:text-lg">
              Explore career-focused computer, digital marketing, web
              development and language courses at IISL. Learn step by step with
              practical guidance.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#course-catalog"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-400 px-6 py-4 text-sm font-extrabold text-[#071b38] shadow-lg shadow-orange-950/20 transition hover:-translate-y-1 hover:bg-orange-300"
              >
                Explore courses <ArrowRight size={18} />
              </a>
              <button
                onClick={() => openWhatsApp()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15"
              >
                <MessageCircle size={18} /> Talk to an advisor
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-blue-100/90">
              {[
                "Beginner-friendly options",
                "Practical skill development",
                "Career guidance",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check size={16} className="text-orange-300" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-400/20 to-orange-400/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"
                alt="Learners collaborating on a project"
                className="h-[300px] w-full rounded-[1.55rem] object-cover object-center sm:h-[390px]"
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-x-2 bottom-2 rounded-b-[1.55rem] bg-gradient-to-t from-[#071b38]/95 via-[#071b38]/65 to-transparent px-5 pb-5 pt-16 text-white sm:px-7 sm:pb-7 sm:pt-20">
                <p className="text-[11px] font-bold uppercase tracking-[.18em] text-orange-300 sm:text-xs">
                  Your next chapter starts here
                </p>
                <p className="mt-1.5 text-lg font-extrabold sm:text-xl">
                  Learn. Practice. Progress.
                </p>
                <p className="mt-1 text-sm text-blue-100">
                  Find a course that matches your goals.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-10 w-full rounded-t-[50%] bg-[#f6f8fc]" />
      </section>

      {/* VALUE PROPOSITION */}
      <section className="relative z-10 mx-auto -mt-2 max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_35px_-25px_rgba(7,27,56,.35)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0B3D91]">
                <Icon size={23} />
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-[#071b38]">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CATALOG */}
      <section
        id="course-catalog"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.22em] text-[#0B3D91]">
              Explore the IISL catalogue
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b38] sm:text-4xl">
              Choose the skill you want to master.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Compare course outlines, explore what you will learn and speak
              with our team about the right batch.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0B3D91]">
              <BookOpen size={20} />
            </span>
            {courses.length} learning programmes
          </div>
        </div>

        <div className="mt-9 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative block flex-1">
              <span className="sr-only">Search courses</span>
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search course, topic or skill..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-11 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-[#0B3D91] focus:bg-white focus:ring-4 focus:ring-blue-900/5"
              />
              {searchTerm && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={17} />
                </button>
              )}
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-400">
                <SlidersHorizontal size={14} /> Level
              </span>
              {levels.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  aria-pressed={selectedLevel === level}
                  className={`rounded-lg px-4 py-2.5 text-xs font-bold transition ${selectedLevel === level ? "bg-[#0B3D91] text-white shadow-md shadow-blue-950/15" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <strong className="text-[#071b38]">
                {filteredCourses.length}
              </strong>{" "}
              of {courses.length} courses
            </p>
            {(searchTerm || selectedLevel !== "All") && (
              <button
                onClick={clearFilters}
                className="text-sm font-bold text-[#0B3D91] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {filteredCourses.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course, index) => (
              <article
                key={course.slug}
                className="group flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_24px_60px_-35px_rgba(7,27,56,.35)]"
              >
                <div className="relative overflow-hidden bg-slate-100">
                  <img
                    src={course.image}
                    alt={course.imageAlt || `${course.title} course at IISL`}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b38]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
                    {course.level}
                  </span>
                  <span className="absolute bottom-4 right-5 text-xs font-bold text-white/90">
                    IISL • {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B3D91]">
                    <Clock3 size={14} /> {course.duration}
                  </div>
                  <h3 className="mt-3 text-xl font-black leading-snug text-[#071b38] transition group-hover:text-[#0B3D91]">
                    {course.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {course.description}
                  </p>
                  <div className="mt-5">
                    <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-slate-400">
                      Skills you can develop
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(course.skills || []).slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}
                      {course.skills?.length > 4 && (
                        <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-[#0B3D91]">
                          +{course.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5 text-xs font-semibold text-amber-800">
                    <BriefcaseBusiness size={16} className="shrink-0" /> Career
                    guidance and placement assistance
                  </div>
                  <div className="mt-auto grid gap-2 pt-6">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#071b38] transition hover:border-[#0B3D91] hover:bg-blue-50 hover:text-[#0B3D91]"
                    >
                      Explore course <ArrowRight size={16} />
                    </Link>
                    <button
                      onClick={() => openWhatsApp(course.title)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B3D91] px-4 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#082e6d]"
                    >
                      <MessageCircle size={17} /> Enquire on WhatsApp
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Search size={30} className="mx-auto text-slate-400" />
            <h3 className="mt-4 text-xl font-black text-[#071b38]">
              No matching course found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try a different keyword or reset the filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-[#0B3D91] px-5 py-3 text-sm font-bold text-white"
            >
              Show all courses
            </button>
          </div>
        )}
      </section>

      {/* CAREER SUPPORT */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#0B3D91]">
              Beyond the classroom
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b38] sm:text-4xl">
              Guidance for your next step.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Build confidence with support that can help you prepare for the
              workplace and understand your next career move.
            </p>
            <button
              onClick={() => openWhatsApp()}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#071b38] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0B3D91]"
            >
              <MessageCircle size={17} /> Ask about career support{" "}
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                "01",
                "Resume preparation",
                "Present your skills and learning clearly.",
              ],
              [
                "02",
                "Interview practice",
                "Prepare for common interview conversations.",
              ],
              [
                "03",
                "Job-search direction",
                "Understand roles and where to find openings.",
              ],
              [
                "04",
                "Learning guidance",
                "Plan your next skills based on your goals.",
              ],
            ].map(([number, title, text]) => (
              <article
                key={number}
                className="rounded-2xl border border-slate-200 bg-[#f8faff] p-5"
              >
                <span className="text-xs font-black tracking-widest text-orange-500">
                  {number}
                </span>
                <h3 className="mt-3 font-extrabold text-[#071b38]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
          <p className="text-xs leading-5 text-slate-500 lg:col-span-2">
            Career and placement assistance means guidance and preparation
            support; employment or selection is not guaranteed and depends on
            employer requirements.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#071b38] px-6 py-14 text-center shadow-2xl sm:px-12">
          <div className="absolute -left-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
          <div className="absolute -bottom-28 -right-20 -z-10 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-orange-300">
            <GraduationCap size={28} />
          </span>
          <p className="mt-6 text-xs font-black uppercase tracking-[.22em] text-orange-300">
            Take the first step
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
            Not sure which course is right for you?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Tell us what you want to learn. Our team can help you explore the
            available course and batch options.
          </p>
          <button
            onClick={() => openWhatsApp()}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-6 py-4 text-sm font-extrabold text-[#071b38] transition hover:-translate-y-1 hover:bg-orange-300"
          >
            <MessageCircle size={18} /> Speak with IISL <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </main>
  );
}