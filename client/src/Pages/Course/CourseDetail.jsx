// import {
//   ArrowLeft,
//   ArrowRight,
//   BookOpen,
//   BriefcaseBusiness,
//   CheckCircle2,
//   Clock3,
//   ExternalLink,
//   FolderKanban,
//   GraduationCap,
//   MapPin,
//   MessageCircle,
//   Route,
//   Sparkles,
// } from "lucide-react";
// import { Link, useParams } from "react-router-dom";
// import { getCourseBySlug } from "./courseData";

// const whatsappNumber = "919310772538";

// function CourseDetail() {
//   const { slug } = useParams();
//   const course = getCourseBySlug(slug);

//   if (!course) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-5 py-16">
//         <div className="max-w-xl text-center">
//           <h1 className="text-3xl font-black text-[#071b38]">
//             Course not found
//           </h1>
//           <p className="mt-3 text-slate-600">
//             This course page may have moved. Browse all available courses.
//           </p>
//           <Link
//             to="/courses"
//             className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B3D91] px-5 py-3 font-bold text-white transition hover:bg-[#093678]"
//           >
//             <ArrowLeft size={18} />
//             View all courses
//           </Link>
//         </div>
//       </section>
//     );
//   }

//   const enquiryMessage = `Hello IISL, I want to enquire about the ${course.title} course. Please share the syllabus, batch details and career support information.`;
//   const enquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`;

//   return (
//     <div className="course-detail-page min-h-screen overflow-hidden bg-slate-50">
//       <section className="relative overflow-hidden bg-[#071b38]">
//         <div className="absolute -left-28 -top-32 h-96 w-96 rounded-full bg-[#0B3D91]/50 blur-3xl" />
//         <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl" />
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

//         <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//           <Link
//             to="/courses"
//             className="inline-flex items-center gap-2 text-sm font-bold text-blue-100 transition hover:text-white"
//           >
//             <ArrowLeft size={17} />
//             All courses
//           </Link>

//           <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
//             <div className="max-w-3xl">
//               <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
//                 <Sparkles size={16} className="text-orange-300" />
//                 IISL course guide
//               </span>
//               <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
//                 {course.title}
//               </h1>
//               <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
//                 {course.overview}
//               </p>
//               <div className="mt-7 flex flex-wrap gap-3">
//                 <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white">
//                   <Clock3 size={17} className="text-orange-300" />
//                   {course.duration}
//                 </span>
//                 <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white">
//                   <GraduationCap size={18} className="text-orange-300" />
//                   {course.level}
//                 </span>
//               </div>
//               <a
//                 href={enquiryUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-6 py-3.5 text-sm font-black text-[#071b38] shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-300"
//               >
//                 <MessageCircle size={18} />
//                 Ask about this course
//                 <ArrowRight size={17} />
//               </a>
//             </div>

//             {course.image ? (
//               <img
//                 src={course.image}
//                 alt={course.imageAlt}
//                 className="hidden aspect-[2.74/1] w-[30rem] rounded-[2rem] border border-white/15 bg-white object-contain shadow-2xl lg:block"
//               />
//             ) : (
//               <div className="hidden h-48 w-48 items-center justify-center rounded-[2.5rem] border border-white/15 bg-white/10 text-orange-300 shadow-2xl backdrop-blur-sm lg:flex">
//                 <GraduationCap size={84} strokeWidth={1.4} />
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {[
//             ...(course.programs
//               ? [{ icon: GraduationCap, label: "Study paths" }]
//               : []),
//             { icon: Route, label: "Learning roadmap" },
//             { icon: BookOpen, label: "Course syllabus" },
//             { icon: FolderKanban, label: "Practical projects" },
//             { icon: BriefcaseBusiness, label: "Career directions" },
//           ].map(({ icon: Icon, label }) => (
//             <a
//               key={label}
//               href={`#${label.toLowerCase().replaceAll(" ", "-")}`}
//               className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-bold text-[#071b38] shadow-sm transition hover:-translate-y-1 hover:border-[#0B3D91]/30 hover:shadow-md"
//             >
//               <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B3D91]/10 text-[#0B3D91]">
//                 <Icon size={20} />
//               </span>
//               {label}
//             </a>
//           ))}
//         </div>

//         {course.programs && (
//           <section id="study-paths" className="scroll-mt-32 pt-16">
//             <SectionHeading
//               eyebrow="Choose your learning path"
//               title="Digital Marketing programs"
//               description="Progress from core marketing skills to advanced strategy and live business practice."
//             />
//             <div className="mt-8 grid gap-5 lg:grid-cols-3">
//               {course.programs.map((program) => (
//                 <article
//                   key={program.title}
//                   className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
//                 >
//                   <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0B3D91]">
//                     {program.duration}
//                   </p>
//                   <h3 className="mt-2 text-xl font-black text-[#071b38]">
//                     {program.title}
//                   </h3>
//                   <ul className="mt-4 space-y-3">
//                     {program.topics.map((topic) => (
//                       <li
//                         key={topic}
//                         className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
//                       >
//                         <CheckCircle2
//                           size={17}
//                           className="mt-0.5 shrink-0 text-[#0B3D91]"
//                         />
//                         {topic}
//                       </li>
//                     ))}
//                   </ul>
//                 </article>
//               ))}
//             </div>
//           </section>
//         )}

//         <section id="learning-roadmap" className="scroll-mt-32 pt-16">
//           <SectionHeading
//             eyebrow="Your learning path"
//             title="Course roadmap"
//             description="A step-by-step path from core concepts to practice. Batch pace and topic coverage can vary."
//           />
//           <div className="mt-8 grid gap-5 lg:grid-cols-3">
//             {course.roadmap.map((step, index) => (
//               <article
//                 key={step.title}
//                 className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
//               >
//                 <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B3D91] text-sm font-black text-white">
//                   {String(index + 1).padStart(2, "0")}
//                 </span>
//                 <h3 className="mt-5 text-lg font-black text-[#071b38]">
//                   {step.title}
//                 </h3>
//                 <ul className="mt-4 space-y-3">
//                   {step.topics.map((topic) => (
//                     <li
//                       key={topic}
//                       className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
//                     >
//                       <CheckCircle2
//                         size={17}
//                         className="mt-0.5 shrink-0 text-[#0B3D91]"
//                       />
//                       {topic}
//                     </li>
//                   ))}
//                 </ul>
//               </article>
//             ))}
//           </div>
//         </section>

//         <section id="course-syllabus" className="scroll-mt-32 pt-16">
//           <SectionHeading
//             eyebrow="Topics and skills"
//             title="Course syllabus"
//             description="Explore the main learning modules included in this course."
//           />
//           <div className="mt-8 grid gap-5 md:grid-cols-2">
//             {course.syllabus.map((module, index) => (
//               <article
//                 key={module.title}
//                 className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
//               >
//                 <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0B3D91]">
//                   Module {String(index + 1).padStart(2, "0")}
//                 </p>
//                 <h3 className="mt-2 text-xl font-black text-[#071b38]">
//                   {module.title}
//                 </h3>
//                 <ul className="mt-4 grid gap-3 sm:grid-cols-2">
//                   {module.topics.map((topic) => (
//                     <li
//                       key={topic}
//                       className="flex items-start gap-2 text-sm leading-6 text-slate-600"
//                     >
//                       <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
//                       {topic}
//                     </li>
//                   ))}
//                 </ul>
//               </article>
//             ))}
//           </div>
//         </section>

//         <section id="practical-projects" className="scroll-mt-32 pt-16">
//           <SectionHeading
//             eyebrow="Learn by doing"
//             title="Projects to build your portfolio"
//             description="Use practical assignments to demonstrate what you can do. Final project selection may depend on the batch."
//           />
//           <div className="mt-8 grid gap-5 md:grid-cols-2">
//             {course.projects.map((project, index) => (
//               <article
//                 key={project.title}
//                 className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
//               >
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
//                   <FolderKanban size={23} />
//                 </div>
//                 <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
//                   Project {String(index + 1).padStart(2, "0")}
//                 </p>
//                 <h3 className="mt-2 text-xl font-black text-[#071b38]">
//                   {project.title}
//                 </h3>
//                 <p className="mt-3 text-sm leading-6 text-slate-600">
//                   {project.description}
//                 </p>
//               </article>
//             ))}
//           </div>
//         </section>

//         <section id="career-directions" className="scroll-mt-32 pt-16">
//           <SectionHeading
//             eyebrow="After learning"
//             title="Career opportunities and where to look"
//             description="These are possible directions, not guaranteed placements. Openings and eligibility depend on your skills, experience, language proficiency and each employer."
//           />
//           <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
//             <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
//               <div className="flex items-center gap-3">
//                 <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B3D91]/10 text-[#0B3D91]">
//                   <BriefcaseBusiness size={22} />
//                 </span>
//                 <h3 className="text-xl font-black text-[#071b38]">
//                   Relevant entry points
//                 </h3>
//               </div>
//               <ul className="mt-6 space-y-4">
//                 {course.careers.map((career) => (
//                   <li
//                     key={career}
//                     className="flex items-start gap-3 text-sm leading-6 text-slate-600"
//                   >
//                     <CheckCircle2
//                       size={18}
//                       className="mt-0.5 shrink-0 text-[#0B3D91]"
//                     />
//                     {career}
//                   </li>
//                 ))}
//               </ul>
//               <p className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
//                 IISL can guide you with resume preparation, interview practice
//                 and job-search direction. Selection is decided by employers;
//                 no job or placement is guaranteed.
//               </p>
//             </article>

//             <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
//               <div className="flex items-center gap-3">
//                 <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
//                   <MapPin size={22} />
//                 </span>
//                 <h3 className="text-xl font-black text-[#071b38]">
//                   Where to find opportunities
//                 </h3>
//               </div>
//               <div className="mt-5 space-y-3">
//                 {course.jobSearch.map((place) => (
//                   <div
//                     key={place.name}
//                     className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
//                   >
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <h4 className="font-bold text-[#071b38]">{place.name}</h4>
//                       {place.url && (
//                         <a
//                           href={place.url}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3D91] hover:underline"
//                         >
//                           Visit site
//                           <ExternalLink size={13} />
//                         </a>
//                       )}
//                     </div>
//                     <p className="mt-1 text-sm leading-6 text-slate-600">
//                       {place.detail}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//               <p className="mt-4 text-xs leading-5 text-slate-500">
//                 Check each vacancy’s eligibility, location, experience and
//                 language requirements before applying.
//               </p>
//             </article>
//           </div>
//         </section>

//         <section className="mt-16 rounded-[2rem] bg-[#071b38] px-6 py-10 text-center sm:px-10 sm:py-12">
//           <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-300">
//             Take your next step
//           </p>
//           <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-black text-white sm:text-3xl">
//             Want to know about the {course.title} batch?
//           </h2>
//           <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100">
//             Ask IISL about the current schedule, fees, syllabus and admission
//             process.
//           </p>
//           <a
//             href={enquiryUrl}
//             target="_blank"
//             rel="noreferrer"
//             className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-6 py-3.5 text-sm font-black text-[#071b38] transition hover:bg-orange-300"
//           >
//             <MessageCircle size={18} />
//             Enquire on WhatsApp
//             <ArrowRight size={17} />
//           </a>
//           <div>
//             <Link
//               to="/courses"
//               className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-100 hover:text-white"
//             >
//               <ArrowLeft size={16} />
//               Explore other courses
//             </Link>
//           </div>
//         </section>
//       </section>
//     </div>
//   );
// }

// function SectionHeading({ eyebrow, title, description }) {
//   return (
//     <div className="max-w-3xl">
//       <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0B3D91]">
//         {eyebrow}
//       </p>
//       <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b38] sm:text-4xl">
//         {title}
//       </h2>
//       <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
//         {description}
//       </p>
//     </div>
//   );
// }

// export default CourseDetail;

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  MapPin,
  MessageCircle,
  Route,
  Sparkles,
  Target,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getCourseBySlug } from "./courseData";

const WHATSAPP = "919310772538";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-black uppercase tracking-[.2em] text-[#0B3D91]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b38] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function BulletList({ items = [] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
        >
          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0B3D91]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CourseDetail() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);

  if (!course) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#f6f8fc] px-5 py-16">
        <div className="max-w-lg text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#0B3D91]">
            <BookOpen size={30} />
          </span>
          <h1 className="mt-5 text-3xl font-black text-[#071b38]">
            Course not found
          </h1>
          <p className="mt-3 text-slate-600">
            This course may have moved. Explore the current IISL course
            catalogue.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B3D91] px-5 py-3 font-bold text-white"
          >
            <ArrowLeft size={17} /> Browse courses
          </Link>
        </div>
      </main>
    );
  }

  const message = `Hello IISL, I am interested in the ${course.title} course. Please share the current fees, syllabus, batch timings and admission process.`;
  const enquiryUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

  const navigation = [
    ...(course.programs
      ? [{ icon: GraduationCap, label: "Study paths", id: "study-paths" }]
      : []),
    { icon: Route, label: "Roadmap", id: "learning-roadmap" },
    { icon: BookOpen, label: "Syllabus", id: "course-syllabus" },
    { icon: FolderKanban, label: "Projects", id: "practical-projects" },
    { icon: BriefcaseBusiness, label: "Career paths", id: "career-directions" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fc]">
      {/* COURSE HERO */}
      <section className="relative isolate overflow-hidden bg-[#071b38]">
        <div className="absolute inset-0 -z-20">
          <img
            src={course.image}
            alt=""
            className="h-full w-full object-cover opacity-20"
            fetchPriority="high"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#06152c]/98 via-[#082a53]/95 to-[#071b38]/90" />
        <div className="absolute -right-20 top-0 -z-10 h-96 w-96 rounded-full bg-orange-400/15 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-6 sm:pb-24 lg:px-8 lg:pt-12">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-100 transition hover:text-white"
          >
            <ArrowLeft size={17} /> All courses
          </Link>

          <div className="mt-9 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-blue-100">
                <Sparkles size={15} className="text-orange-300" />
                IISL learning programme
              </span>

              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {course.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100/90 sm:text-lg">
                {course.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white">
                  <Clock3 size={17} className="text-orange-300" />
                  {course.duration}
                </span>

                <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white">
                  <GraduationCap size={18} className="text-orange-300" />
                  {course.level}
                </span>
              </div>

              <a
                href={enquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-6 py-4 text-sm font-extrabold text-[#071b38] shadow-lg transition hover:-translate-y-1 hover:bg-orange-300"
              >
                <MessageCircle size={18} />
                Enquire about this course
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-400/30 to-orange-400/20 blur-xl" />

              <img
                src={course.image}
                alt={course.imageAlt || `${course.title} learning`}
                className="relative h-[280px] w-full rounded-[1.7rem] border border-white/15 object-cover object-center shadow-2xl sm:h-[390px]"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK NAV */}
      <section className="relative z-10 mx-auto -mt-6 max-w-7xl px-5 sm:px-6 lg:px-8">
        <nav
          aria-label="Course sections"
          className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {navigation.map(({ icon: Icon, label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-slate-700 transition hover:bg-blue-50 hover:text-[#0B3D91]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0B3D91]">
                <Icon size={18} />
              </span>
              {label}
            </a>
          ))}
        </nav>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-8">
        {/* SKILLS */}
        <section className="pt-16">
          <SectionHeading
            eyebrow="Skills you can develop"
            title="What you will learn"
            description="Explore the core skills and practical knowledge covered in this programme."
          />

          <div className="mt-7 flex flex-wrap gap-3">
            {(course.skills || []).map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm font-bold text-[#071b38] shadow-sm"
              >
                <CheckCircle2 size={16} className="text-[#0B3D91]" />
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* PROGRAMS */}
        {course.programs && (
          <section id="study-paths" className="scroll-mt-28 pt-20">
            <SectionHeading
              eyebrow="Choose your learning path"
              title="Explore programme options"
              description="Select a learning duration that fits your goals. Ask IISL to confirm current batch availability and topic coverage."
            />

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {course.programs.map((program, index) => (
                <article
                  key={program.title}
                  className={`rounded-3xl border bg-white p-6 shadow-sm ${
                    index === 1
                      ? "border-[#0B3D91]/30 ring-2 ring-[#0B3D91]/5"
                      : "border-slate-200"
                  }`}
                >
                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0B3D91]">
                    {program.duration}
                  </span>

                  <h3 className="mt-4 text-2xl font-black text-[#071b38]">
                    {program.title}
                  </h3>

                  <BulletList items={program.topics} />

                  <a
                    href={enquiryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#0B3D91] hover:underline"
                  >
                    Ask about this path <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ROADMAP */}
        <section id="learning-roadmap" className="scroll-mt-28 pt-20">
          <SectionHeading
            eyebrow="Step by step"
            title="Your learning roadmap"
            description="A structured progression from fundamentals to guided practice. Actual pacing may vary by batch."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {course.roadmap.map((step, index) => (
              <article
                key={step.title}
                className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#071b38] text-sm font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-xl font-black text-[#071b38]">
                  {step.title}
                </h3>

                <BulletList items={step.topics} />
              </article>
            ))}
          </div>
        </section>

        {/* SYLLABUS */}
        <section id="course-syllabus" className="scroll-mt-28 pt-20">
          <SectionHeading
            eyebrow="Inside the course"
            title="Course syllabus"
            description="Review the key modules and topics included in the course outline."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {course.syllabus.map((module, index) => (
              <article
                key={module.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-black uppercase tracking-[.16em] text-[#0B3D91]">
                  Module {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-2 text-xl font-black text-[#071b38]">
                  {module.title}
                </h3>

                <BulletList items={module.topics} />
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="practical-projects" className="scroll-mt-28 pt-20">
          <SectionHeading
            eyebrow="Learn by doing"
            title="Practical projects"
            description="Practice through assignments that help you apply concepts and demonstrate your learning. Project selection may vary by batch."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {course.projects.map((project, index) => (
              <article
                key={project.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                  <FolderKanban size={23} />
                </span>

                <p className="mt-5 text-xs font-black uppercase tracking-[.16em] text-slate-400">
                  Project {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-2 text-xl font-black text-[#071b38]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CAREERS */}
        <section id="career-directions" className="scroll-mt-28 pt-20">
          <SectionHeading
            eyebrow="Where your skills can lead"
            title="Career directions and job search"
            description="These are possible role directions, not guaranteed placements. Eligibility and selection depend on skills, experience, language ability and employer requirements."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0B3D91]">
                <Target size={23} />
              </span>

              <h3 className="mt-4 text-xl font-black text-[#071b38]">
                Possible entry-level roles
              </h3>

              <BulletList items={course.careers} />

              <p className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                IISL can provide career guidance such as resume preparation,
                interview practice and job-search direction. Hiring decisions
                are made by employers; employment is not guaranteed.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <MapPin size={23} />
              </span>

              <h3 className="mt-4 text-xl font-black text-[#071b38]">
                Where to explore opportunities
              </h3>

              <div className="mt-5 space-y-3">
                {course.jobSearch.map((place) => (
                  <div
                    key={place.name}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-extrabold text-[#071b38]">
                        {place.name}
                      </h4>

                      {place.url && (
                        <a
                          href={place.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3D91] hover:underline"
                        >
                          Visit site <ExternalLink size={13} />
                        </a>
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {place.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Review each vacancy's eligibility, location, experience and
                language requirements before applying.
              </p>
            </article>
          </div>
        </section>

        {/* CTA */}
        <section className="relative isolate mt-20 overflow-hidden rounded-[2rem] bg-[#071b38] px-6 py-12 text-center sm:px-10 sm:py-16">
          <div className="absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-blue-500/25 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 -z-10 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />

          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-orange-300">
            <MessageCircle size={27} />
          </span>

          <p className="mt-5 text-xs font-black uppercase tracking-[.2em] text-orange-300">
            Admissions enquiry
          </p>

          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black text-white sm:text-4xl">
            Ready to take the next step?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Ask about current fees, batch timings, course duration and admission
            availability.
          </p>

          <a
            href={enquiryUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-6 py-4 text-sm font-extrabold text-[#071b38] transition hover:-translate-y-1 hover:bg-orange-300"
          >
            Enquire on WhatsApp <ArrowRight size={17} />
          </a>

          <div>
            <Link
              to="/courses"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-100 hover:text-white"
            >
              <ArrowLeft size={16} /> Explore other courses
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}