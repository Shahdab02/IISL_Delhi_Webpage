import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock3,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  Send,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const Careers = () => {
  const [department, setDepartment] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [submitStatus, setSubmitStatus] = useState({
    type: "idle",
    message: "",
  });

  const openings = [
    {
      title: "Admission Counselor",
      department: "Admissions",
      location: "Rohini, Delhi",
      type: "Full-time",
      experience: "1-3 years",
      description:
        "Guide prospective students, explain programs clearly and help learners choose the right career path.",
    },
    {
      title: "Telesales Executive",
      department: "Admissions",
      location: "Rohini, Delhi",
      type: "Full-time",
      experience: "0-2 years",
      description:
        "Connect with prospective students, explain IISL programs and convert enquiries into admissions.",
    },
    {
      title: "Web Development Trainer",
      department: "Training",
      location: "Rohini, Delhi",
      type: "Full-time",
      experience: "2-5 years",
      description:
        "Teach practical web development with an engaging, project-led approach for beginner and advanced learners.",
    },
    {
      title: "Tech Services — Future Opportunities",
      department: "Tech Services",
      location: "Rohini, Delhi",
      type: "Future talent pool",
      experience: "All experience levels",
      description:
        "Interested in future IISL agency work in web development, design, or related digital services? Share your profile for consideration when suitable roles open. This is not a current vacancy.",
      isFutureOpportunity: true,
    },
  ];

  const currentOpeningCount = openings.filter(
    (role) => !role.isFutureOpportunity,
  ).length;

  const departments = [
    "All",
    ...new Set(openings.map((role) => role.department)),
  ];

  const filteredOpenings = (() => {
    const normalizedQuery = query.trim().toLowerCase();

    return openings.filter((role) => {
      const matchesDepartment =
        department === "All" || role.department === department;

      const matchesQuery =
        !normalizedQuery ||
        `${role.title} ${role.department} ${role.location}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesDepartment && matchesQuery;
    });
  })();

  const chooseRole = (roleTitle) => {
    setSelectedRole(roleTitle);

    document
      .getElementById("career-application")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Formspree Career Application Submission
  const handleCareerSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    setSubmitStatus({ type: "submitting", message: "" });

    try {
      const formData = new FormData(form);

      formData.set(
        "_subject",
        `IISL Job Application - ${formData.get("role")}`,
      );

      formData.set("_replyto", formData.get("email") || "");

      const response = await fetch("https://formspree.io/f/mbgygqqn", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        const responseData = await response.json().catch(() => null);

        const responseMessage =
          responseData?.errors?.map((error) => error.message).join(" ") ||
          "The application could not be submitted.";

        throw new Error(responseMessage);
      }

      setSubmitStatus({
        type: "success",
        message: "Thank you. Your application has been submitted.",
      });

      form.reset();
      setSelectedRole("");
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "The application could not be submitted. Please try again.",
      });
    }
  };

  const benefits = [
    {
      icon: HeartHandshake,
      title: "Purposeful Work",
      text: "Help students and businesses achieve meaningful real-world outcomes.",
    },
    {
      icon: GraduationCap,
      title: "Grow Continuously",
      text: "Learn with a driven team and build skills through live projects.",
    },
    {
      icon: Users,
      title: "Supportive Culture",
      text: "Work in a collaborative environment where every contribution matters.",
    },
    {
      icon: Target,
      title: "Clear Progress",
      text: "Own responsibilities, receive feedback and see your impact clearly.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Find a role",
      text: "Explore openings and choose the position that fits your strengths.",
    },
    {
      number: "02",
      icon: Send,
      title: "Share your profile",
      text: "Submit your details and tell us why you are interested in IISL.",
    },
    {
      number: "03",
      icon: MessageCircle,
      title: "Meet the team",
      text: "Selected candidates will be invited for an interview and practical discussion.",
    },
    {
      number: "04",
      icon: BriefcaseBusiness,
      title: "Start creating impact",
      text: "Join our team and begin contributing to students and client success.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      {/* HERO SECTION */}
      <section className="career-hero relative overflow-hidden bg-[#071b38] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#0B3D91]/40 blur-3xl" />

          <div className="absolute right-[-8rem] top-20 h-96 w-96 rounded-full bg-[#4DA3FF]/20 blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-3 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-[#93c5fd] backdrop-blur">
              <Sparkles size={16} />
              Build Your Career at IISL
            </div>

            <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">
              Do work that
              <span className="block text-[#4DA3FF]">shapes futures.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Join a training institute and digital agency where education,
              creativity and practical skills come together every day.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#open-roles"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f5a623] px-6 py-3.5 font-bold text-[#071b38] shadow-lg shadow-black/15 transition hover:-translate-y-1 hover:bg-[#ffc15a]"
              >
                Explore Open Roles
                <ArrowRight size={18} />
              </a>

              <a
                href="#career-application"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
              >
                Send Your CV
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/10" />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4DA3FF]/20 text-[#93c5fd]">
                  <Building2 size={25} />
                </div>

                <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                  Hiring now
                </span>
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-[#93c5fd]">
                Life at IISL
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight">
                Learn. Create. Inspire.
              </h2>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  ["Practical", "work"],
                  ["Student-first", "culture"],
                  ["Real", "projects"],
                  ["Growth", "mindset"],
                ].map(([strong, light]) => (
                  <div
                    key={strong}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <p className="font-bold">{strong}</p>
                    <p className="mt-1 text-sm text-slate-300">{light}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-3">
          {[
            [currentOpeningCount, "Current roles"],
            ["3+", "Core teams"],
            ["1:1", "Growth support"],
            ["Delhi", "Rohini location"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`py-7 text-center sm:py-9 ${
                index > 0 ? "border-l border-slate-200" : ""
              } ${
                index > 1
                  ? "mt-px border-t border-slate-200 lg:mt-0 lg:border-t-0"
                  : ""
              }`}
            >
              <p className="text-2xl font-black text-[#0B3D91] sm:text-3xl">
                {value}
              </p>

              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OPENINGS SECTION */}
      <section
        id="open-roles"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-3 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
              Current Openings & Future Opportunities
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#071b38] sm:text-4xl">
              Find your next opportunity
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Discover a role where your skills can create value and your ideas
            can help shape IISL's next chapter.
          </p>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search openings</span>

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search role or department"
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {departments.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDepartment(item)}
                aria-pressed={department === item}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  department === item
                    ? "bg-[#0B3D91] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* JOB CARDS */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {filteredOpenings.map((role) => (
            <article
              key={role.title}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#4DA3FF]/70 hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B3D91]">
                    {role.department}
                  </p>

                  <h3 className="mt-2 text-xl font-black text-[#071b38]">
                    {role.title}
                  </h3>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                    role.isFutureOpportunity
                      ? "bg-blue-50 text-blue-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {role.isFutureOpportunity ? "Future talent pool" : "Open"}
                </span>
              </div>

              <p className="mt-4 min-h-14 text-sm leading-7 text-slate-600">
                {role.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2">
                  <MapPin size={14} />
                  {role.location}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2">
                  <Clock3 size={14} />
                  {role.type}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2">
                  <Laptop size={14} />
                  {role.experience}
                </span>
              </div>

              <button
                type="button"
                onClick={() => chooseRole(role.title)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0B3D91] transition group-hover:gap-3"
              >
                {role.isFutureOpportunity
                  ? "Share your profile"
                  : "Apply for this role"}

                <ArrowRight size={17} />
              </button>
            </article>
          ))}
        </div>

        {filteredOpenings.length === 0 && (
          <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <BriefcaseBusiness className="mx-auto text-slate-400" size={32} />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No matching roles
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or department.
            </p>
          </div>
        )}
      </section>

      {/* WHY IISL */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-3">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
              Why IISL
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#071b38] sm:text-4xl">
              A workplace built around growth
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-[#4DA3FF]/60 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D91]/10 text-[#0B3D91]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-black text-[#071b38]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {benefit.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HIRING PROCESS */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-3 lg:py-20">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
            How to Join
          </p>

          <h2 className="mt-3 text-3xl font-black text-[#071b38] sm:text-4xl">
            Our hiring process
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-3xl border border-slate-200 bg-white p-6"
              >
                <span className="absolute right-5 top-5 text-3xl font-black text-slate-100">
                  {step.number}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D91] text-white">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-black text-[#071b38]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CAREER APPLICATION */}
      <section
        id="career-application"
        className="border-y border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:px-3">
          {/* CONTACT DETAILS */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
              Apply Now
            </p>

            <h2 className="mt-3 text-3xl font-black leading-tight text-[#071b38] sm:text-4xl">
              Ready to make your next move?
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Tell us about yourself and the role you are interested in. Our
              team will review your profile and get in touch.
            </p>

            <div className="mt-7 space-y-4">
              <a
                href="mailto:iisldelhi@gmail.com"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700 transition hover:border-[#0B3D91]/40"
              >
                <Mail size={18} className="text-[#0B3D91]" />
                iisldelhi@gmail.com
              </a>

              <a
                href="https://wa.me/919310772538"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700 transition hover:border-emerald-500/40"
              >
                <MessageCircle size={18} className="text-emerald-600" />
                Chat with IISL
              </a>
            </div>
          </div>

          {/* APPLICATION FORM */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
            {submitStatus.type === "success" ? (
              <div className="flex min-h-75 flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={34} />
                </div>

                <h3 className="mt-5 text-2xl font-black text-[#071b38]">
                  Application sent
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                  Thank you for your interest in IISL. Our team will review your
                  profile and contact you if it is a match.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleCareerSubmit}
                encType="multipart/form-data"
                className="space-y-5"
              >
                {/* Formspree spam protection */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <input
                  type="hidden"
                  name="application_type"
                  value="Job Application"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Full Name
                    </label>

                    <input
                      id="career-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-phone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Phone Number
                    </label>

                    <input
                      id="career-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="career-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-role"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Position
                    </label>

                    <select
                      id="career-role"
                      name="role"
                      value={selectedRole}
                      onChange={(event) => setSelectedRole(event.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
                    >
                      <option value="">Select a role</option>

                      {openings.map((role) => (
                        <option key={role.title} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Tell us about yourself
                  </label>

                  <textarea
                    id="career-message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Share your experience, key skills and why you want to join IISL"
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="career-resume"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Resume Link
                  </label>

                  <input
                    id="career-resume"
                    name="resume_url"
                    type="url"
                    required
                    placeholder="Google Drive, Dropbox or portfolio resume URL"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#0B3D91] focus:ring-4 focus:ring-[#0B3D91]/10"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    PDF या resume का public/shareable link दें। Link को “Anyone
                    with the link” से viewable रखें।
                  </p>
                </div>

                {submitStatus.type === "error" && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                  >
                    {submitStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitStatus.type === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3D91] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0B3D91]/15 transition hover:-translate-y-0.5 hover:bg-[#093678] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitStatus.type === "submitting"
                    ? "Sending Application..."
                    : "Submit Application"}

                  <Send size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Careers;

