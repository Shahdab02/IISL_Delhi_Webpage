import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  GraduationCap,
  Laptop,
  Languages,
  MapPin,
  Rocket,
  Sparkles,
  Target,
  Users,
  Zap,
  ShieldCheck,
  Clock,
  Building2,
  FileCheck2,
  ArrowUpRight,
} from "lucide-react";

import certificate from "../../assets/optimized/media9.webp";
import marketingCertificate from "../../assets/optimized/marketing_certificate_compressed.webp";

const courses = [
  {
    icon: Laptop,
    title: "Basic Computer & MS Office",
    category: "Computer Education",
    description:
      "Build strong computer fundamentals, typing, MS Word, Excel, PowerPoint, internet skills and everyday digital confidence.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Digital Marketing",
    category: "Digital Skills",
    description:
      "Learn SEO, social media marketing, Google Ads, Meta Ads, content marketing and digital campaign management.",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
    category: "Technology",
    description:
      "Develop frontend and backend skills with HTML, CSS, JavaScript, React, Node.js, databases, APIs and practical projects.",
  },
  {
    icon: Languages,
    title: "English Speaking",
    category: "Language Learning",
    description:
      "Improve spoken English, vocabulary, grammar, pronunciation, communication and interview confidence.",
  },
  {
    icon: Languages,
    title: "German Language",
    category: "Foreign Languages",
    description:
      "Learn German vocabulary, grammar, pronunciation and everyday conversations for education, travel and professional goals.",
  },
  {
    icon: Languages,
    title: "French Language",
    category: "Foreign Languages",
    description:
      "Develop French speaking, listening, reading and writing skills through structured language practice.",
  },
];

const values = [
  {
    icon: Target,
    title: "Practical Learning",
    text: "Learners build useful skills through structured lessons, hands-on practice and trainer guidance.",
  },
  {
    icon: Laptop,
    title: "Purposeful Digital Work",
    text: "Our agency shapes websites and digital services around each business's goals and audience.",
  },
  {
    icon: Users,
    title: "Personal Guidance",
    text: "We listen, explain options clearly and help learners and businesses choose a useful next step.",
  },
  {
    icon: Rocket,
    title: "Growth That Fits Your Goals",
    text: "From learning a new skill to improving an online presence, we focus on practical progress.",
  },
];

const promises = [
  "Practical and hands-on learning",
  "Beginner-friendly teaching approach",
  "Guidance from trainers",
  "Computer-based learning environment",
  "Assignments and project exposure",
  "Doubt-solving support",
  "Communication and interview guidance",
  "Placement assistance",
];

const learningSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding a learner's goals or a business's needs.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Choose a suitable learning path or agree on a clear project scope.",
    icon: Target,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Learners practise skills; agency teams deliver the agreed digital work.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Apply new skills or strengthen your business's digital presence.",
    icon: Rocket,
  },
];

const credentialDetails = [
  ["Trainer Name", "Sumit Aggarwal"],
  ["Trainer ID", "TRB696049"],
  ["Assessment Result", "Successfully Cleared"],
  ["Trainer Grade", "Grade B"],
  ["Qualification", "Assistant Mason"],
  ["Qualification Pack", "ICE/CON/Q0102 – Version 3.0"],
  ["NSQF Level", "Level 3"],
  [
    "Issuing Organisation",
    "Integrated Council for Entrepreneurship and Skilling (ICES)",
  ],
  ["Date of Issue", "04 November 2026"],
  ["Valid Up To", "04 November 2028"],
];

const About = () => {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/25 blur-3xl" />
          <div className="absolute -right-32 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-blue-600/20 blur-3xl" />

          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-300 backdrop-blur">
              <Sparkles size={17} />
              Training Institute + Digital Agency
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
              Practical skills for people.
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Digital growth for businesses.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              IISL brings together practical, career-focused training in Rohini
              and digital services that help businesses build their online
              presence. Learn useful skills with us, or partner with our agency
              for website, SEO and marketing support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <MapPin size={19} className="text-cyan-400" />
              647 Gram Sabha, Rohini Sector 23, Delhi – 110086
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Courses
                <BookOpen size={19} />
              </a>

              <a
                href="/tech-service"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore Agency Services
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* INSTITUTE HIGHLIGHTS */}
      <section className="relative z-10 -mt-12 px-5">
        <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl lg:grid-cols-4">
          {[
            { icon: Laptop, number: "10+", label: "Computers" },
            { icon: BookOpen, number: "6", label: "Featured Courses" },
            { icon: Code2, number: "Practical", label: "Learning Approach" },
            {
              icon: BriefcaseBusiness,
              number: "Digital",
              label: "Agency Services",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="border-b border-r border-slate-100 p-6 text-center last:border-r-0 sm:p-7 lg:border-b-0"
              >
                <Icon className="mx-auto text-blue-600" size={29} />
                <h3 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
                  {item.number}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              One Institute. One Agency.
              <span className="block text-blue-600">
                Two Ways to Grow.
              </span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-slate-600">
              Indian Institute of Skills & Languages (IISL) brings together a
              training institute for learners and a digital agency for
              businesses, based in Rohini, Delhi. We help people develop
              practical skills and help organisations strengthen their online
              presence.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              At the institute, programmes cover computer education, full stack
              development, digital marketing, English communication and foreign
              languages. Through IISL Digital, businesses can explore website
              development, SEO, advertising, e-commerce and social media
              services.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Both sides share a practical, goal-focused approach: clear
              guidance, useful outcomes and support shaped around the people we
              work with.
            </p>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex items-start gap-3">
                <BriefcaseBusiness
                  size={21}
                  className="mt-0.5 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-bold text-slate-900">
                    One team, two kinds of support
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Learn with IISL or work with IISL Digital. We help you
                    understand the right next step for your course or business
                    project.
                  </p>
                  <a
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline"
                  >
                    Talk with our team
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600">
                <GraduationCap className="text-white" size={26} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Understand • Plan • Build • Grow
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  We use the same practical, supportive approach for learning
                  journeys and digital projects.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-3xl" />

            <div className="relative rounded-3xl bg-slate-950 p-7 shadow-2xl sm:p-9">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                  <GraduationCap className="text-white" size={30} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">
                    How We Work
                  </p>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Practical Support, Clear Goals
                  </h3>
                </div>
              </div>

              <div className="mt-9 space-y-5">
                {learningSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.number}
                      className="flex gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">
                          {step.number}. {step.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NSDC / SKILL INDIA TRAINER CREDENTIAL */}
      <section className="relative overflow-hidden bg-slate-950 py-12 sm:py-14">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-300">
              <ShieldCheck size={17} />
              Trainer Qualification & Credential
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Recognised Skill Development.
              <span className="block text-amber-400">
                A Commitment to Better Learning.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              At IISL, we value professional development and skill-based
              education. We are proud to showcase the trainer credential of
              Sumit Aggarwal, carrying Skill India and NSDC branding, for his
              successfully cleared trainer assessment.
            </p>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
            {/* CERTIFICATE IMAGE */}
            <div>
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white p-3 shadow-2xl sm:p-5">
                <a
                  href={certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View full trainer certificate"
                >
                  <img
                    src={certificate}
                    alt="Skill India and NSDC branded trainer certificate of Sumit Aggarwal"
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-xl object-contain transition duration-300 hover:scale-[1.01]"
                  />
                </a>
              </div>

              <p className="mt-4 text-center text-sm text-slate-400">
                Official certificate image displayed for public information.
                Click the image to view it in full size.
              </p>
            </div>

            {/* CERTIFICATE DETAILS */}
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15">
                  <Award className="text-amber-400" size={30} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                    Certified Trainer
                  </p>
                  <h3 className="mt-1 text-2xl font-black text-white">
                    Sumit Aggarwal
                  </h3>
                </div>
              </div>

              <p className="mt-6 leading-7 text-slate-300">
                The certificate records successful completion of the trainer
                assessment for the Assistant Mason qualification, with a Grade B
                result, under NSQF Level 3.
              </p>

              <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                {credentialDetails.map(([label, value], index) => (
                  <div
                    key={label}
                    className={`flex flex-col gap-1 px-5 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-5 sm:py-3 ${
                      index !== credentialDetails.length - 1
                        ? "border-b border-white/10"
                        : ""
                    }`}
                  >
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="text-sm font-semibold text-white sm:max-w-[60%] sm:text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4">
                <FileCheck2
                  size={22}
                  className="mt-0.5 shrink-0 text-amber-400"
                />
                <div>
                  <h4 className="font-bold text-amber-300">
                    Certificate Information
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    Issuing organisation shown on the certificate: Integrated
                    Council for Entrepreneurship and Skilling (ICES). The
                    credential relates to the named trainer and the specific
                    Assistant Mason qualification.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs leading-6 text-slate-400">
                Transparency note: This is an individual trainer credential. It
                does not represent institute-wide NSDC accreditation,
                affiliation or NSDC certification of every IISL course. Students
                should check the specific certification offered for their chosen
                course before admission.
              </p>
            </div>
          </div>

          <div className="mt-12 grid items-center gap-8 rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
            <a
              href={marketingCertificate}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Dr. Sumit Aggarwal's Social Media Marketing certificate at full size"
              className="group rounded-2xl bg-slate-950 p-2 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-amber-950/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 sm:p-3"
            >
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-slate-900 sm:aspect-[3/2]">
                <img
                  src={marketingCertificate}
                  alt="Certificate of excellence awarded to Dr. Sumit Aggarwal for completing Social Media Marketing and passing the skill test"
                  width="2339"
                  height="1654"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="flex items-center justify-between gap-3 px-2 pb-1 pt-4 text-sm font-semibold text-amber-200">
                Social Media Marketing Certificate
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-slate-300 transition group-hover:text-white sm:text-sm">
                  View full size
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </span>
            </a>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-300">
                <Award size={17} aria-hidden="true" />
                Social Media Marketing
              </span>
              <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl">
                Practical skills start with curious trainers.
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Our instructor completed Social Media Marketing training and
                passed the skill test. This individual credential reflects a
                commitment to continued learning and helps students see the
                value of building relevant digital skills.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                This is an individual trainer credential, not an institute-wide
                accreditation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR COURSES */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              What You Can Learn
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">
              Choose the Right Skills.
              <span className="text-blue-600"> Shape Your Career.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore our learning programmes designed to develop computer,
              technology, digital marketing and communication skills.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const Icon = course.icon;

              return (
                <div
                  key={course.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                      {course.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-black text-slate-900">
                    {course.title}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-7 text-slate-600">
                    {course.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-600">
                    <CheckCircle2 size={17} />
                    Practical Learning Approach
                  </div>

                  <a
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition group-hover:text-blue-600"
                  >
                    Enquire About This Course
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <a
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              View All Course Details
              <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE IISL */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Why Choose IISL?
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">
              A Better Learning Experience
              <span className="text-blue-600"> Starts Here.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              We focus on the things that matter to students and their families:
              quality learning, guidance, practical exposure and a supportive
              environment.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                    <Icon className="text-white" size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOR PARENTS AND STUDENTS */}
      <section className="bg-blue-50 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              For Students & Parents
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">
              Your Learning Journey.
              <span className="block text-blue-600">Our Guidance.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Choosing an institute is an important decision. At IISL, we
              encourage students and parents to understand the course, training
              approach and learning outcomes before admission.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                <GraduationCap className="text-white" size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-black">For Students</h3>

              <p className="mt-3 leading-7 text-slate-600">
                Build confidence and develop skills that support your education
                and career goals.
              </p>

              <ul className="mt-6 space-y-4">
                {[
                  "Learn at your current skill level",
                  "Develop practical computer skills",
                  "Work on assignments and projects",
                  "Improve communication and confidence",
                  "Receive guidance for career preparation",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-amber-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-950 p-8 shadow-xl sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500">
                <ShieldCheck className="text-white" size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-black text-white">
                For Parents
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                We believe parents should have clear information about the
                education and training their children receive.
              </p>

              <ul className="mt-6 space-y-4">
                {[
                  "Clear course information before admission",
                  "Guidance on suitable learning programmes",
                  "Practical learning and skill development",
                  "Supportive trainer interaction",
                  "Career and placement assistance information",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm font-medium text-slate-300"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-amber-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-7 rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-400">
                We encourage parents to visit the institute, discuss course
                details and understand the learning process before making an
                admission decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section className="bg-slate-950 py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
              <Award className="text-white" size={30} />
            </div>

            <h2 className="mt-6 text-3xl font-black text-white sm:text-4xl">
              Our Promise to Every Learner
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
              We aim to create an environment where every learner can
              understand, practice, improve and move forward with confidence.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((promise) => (
              <div
                key={promise}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <CheckCircle2 size={20} className="shrink-0 text-amber-400" />
                <span className="text-sm font-semibold text-slate-200">
                  {promise}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-7 lg:grid-cols-2">
          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
              <Target className="text-white" size={27} />
            </div>

            <h2 className="mt-7 text-3xl font-black">Our Vision</h2>

            <p className="mt-5 leading-8 text-slate-600">
              To be a trusted place for practical skill development and a
              dependable digital growth partner for businesses—helping people
              and organisations move forward with confidence.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-950 p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
              <Rocket className="text-white" size={27} />
            </div>

            <h2 className="mt-7 text-3xl font-black text-white">Our Mission</h2>

            <p className="mt-5 leading-8 text-slate-400">
              To provide accessible, career-focused training for learners and
              tailored digital services for businesses through practical work,
              clear guidance and solutions shaped around real goals.
            </p>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Visit Our Institute
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Your Next Step Starts
              <span className="text-blue-600"> at IISL.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Visit us to discuss your interests, explore available courses and
              understand how our training programmes can support your goals.
            </p>

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <MapPin className="mt-1 shrink-0 text-blue-600" size={25} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Indian Institute of Skills & Languages
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  647, Gram Sabha Main Road, Near Rohini Sector-23, Pooth Kalan,
                  Delhi – 110086, India.
                </p>
              </div>
            </div>

            <a
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Contact IISL
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Building2 size={29} />
            </div>

            <h3 className="mt-6 text-2xl font-black">
              Start With the Right Course
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Not sure which course is right for you? Talk to our team. We can
              help you understand available programmes, learning levels and
              admission information.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <BookOpen size={19} className="text-blue-600" />
                Course and fee information
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <Users size={19} className="text-blue-600" />
                Personal admission guidance
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <Clock size={19} className="text-blue-600" />
                Batch and schedule information
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL ADMISSION CTA */}
      <section className="px-5 py-16">
        <div className="brand-gradient relative mx-auto max-w-6xl overflow-hidden rounded-3xl p-8 text-center shadow-2xl sm:p-12 lg:p-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 font-semibold text-blue-100">
              <Zap size={18} />
              For Learners & Businesses
            </div>

            <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl lg:text-5xl">
              Ready for Your Next Step?
              <span className="block">Let’s Build It Together.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
              Explore practical courses for your growth, or talk with IISL
              Digital about the right online services for your business.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-slate-100"
              >
                Explore Courses
                <BookOpen size={19} />
              </a>

              <a
                href="/tech-service"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-bold text-white transition hover:bg-white/20"
              >
                Explore Agency Services
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
