import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  GraduationCap,
  Laptop,
  MessageCircle,
  Rocket,
  Sparkles,
  Target,
  Users,
  Layers3,
} from "lucide-react";

const WhyUs = () => {
  const stats = [
    {
      number: "02",
      label: "Ways to Grow",
      icon: Sparkles,
    },
    {
      number: "06",
      label: "Featured Courses",
      icon: BookOpen,
    },
    {
      number: "10+",
      label: "Computers",
      icon: Laptop,
    },
    {
      number: "Custom",
      label: "Pricing by Scope",
      icon: BriefcaseBusiness,
    },
  ];

  const features = [
    {
      icon: Target,
      title: "Practical, Career-Focused Courses",
      description:
        "Explore computer, technology, digital marketing and language courses with a practical learning focus.",
      tag: "For Learners",
    },
    {
      icon: Laptop,
      title: "Hands-On Training",
      description:
        "Build confidence by practising concepts through computer-based activities, assignments and projects.",
      tag: "For Learners",
    },
    {
      icon: Code2,
      title: "Guidance Along the Way",
      description:
        "Get help understanding course options, learning steps and ways to prepare for your next goal.",
      tag: "For Learners",
    },
    {
      icon: Users,
      title: "A Supportive Learning Environment",
      description:
        "Ask questions, strengthen your foundation and progress at a pace that supports your learning.",
      tag: "For Learners",
    },
    {
      icon: BriefcaseBusiness,
      title: "Digital Services for Business",
      description:
        "Explore website development, SEO, advertising, e-commerce and social media services for your business.",
      tag: "For Businesses",
    },
    {
      icon: Target,
      title: "Scoped Around Your Goals",
      description:
        "Discuss your goals and priorities so the service plan fits the work you actually need.",
      tag: "For Businesses",
    },
    {
      icon: Code2,
      title: "Practical Online Solutions",
      description:
        "Get support to build a stronger website, improve search visibility or manage digital campaigns.",
      tag: "For Businesses",
    },
    {
      icon: MessageCircle,
      title: "Clear Project Conversations",
      description:
        "Discuss scope, deliverables and timeline with our team before receiving a tailored quotation.",
      tag: "For Businesses",
    },
  ];

  const highlights = [
    "Practical courses for skill development",
    "Hands-on computer learning and projects",
    "Trainer guidance and course advice",
    "Websites and e-commerce services",
    "SEO and digital advertising support",
    "Social media and content services",
    "Project scope and pricing based on requirements",
  ];

  const learningSteps = [
    {
      number: "01",
      title: "Share Your Goal",
      description:
        "Tell us what you want to learn or what your business needs to achieve.",
      icon: BookOpen,
    },
    {
      number: "02",
      title: "Choose a Path",
      description:
        "Explore a suitable course or define the scope of a digital project.",
      icon: Target,
    },
    {
      number: "03",
      title: "Learn or Launch",
      description:
        "Build skills through practice, or work with IISL Digital on agreed services.",
      icon: Code2,
    },
    {
      number: "04",
      title: "Move Forward",
      description:
        "Apply what you learn or keep improving your business's digital presence.",
      icon: Rocket,
    },
  ];

  const learningModel = [
    {
      icon: Users,
      title: "Understand",
      description: "Listen to goals and requirements",
    },
    {
      icon: Target,
      title: "Plan",
      description: "Choose the right course or scope",
    },
    {
      icon: Layers3,
      title: "Deliver",
      description: "Practical learning or agreed services",
    },
    {
      icon: Rocket,
      title: "Grow",
      description: "Build skills or online presence",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-linear-to-br from-blue-950 via-blue-900 to-blue-900 text-white">
        {/* Background Decorations */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                <Sparkles size={17} className="text-yellow-300" />
                Institute + Digital Agency
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                Your Next Step.
                <span className="block text-blue-300">Built Around Your Goals.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
                IISL supports learners with practical training in Rohini and
                helps businesses grow online through tailored digital services.
                Choose a course for your next skill, or talk with our agency
                about your business goals.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-blue-900 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  For Learners: Explore Courses
                  <Rocket size={18} />
                </a>

                <a
                  href="/tech-service"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  For Businesses: Agency Services
                  <BriefcaseBusiness size={18} />
                </a>
              </div>
            </div>

            {/* Right Card */}
            <div className="relative">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                    <GraduationCap size={26} />
                  </div>

                  <div>
                    <p className="text-sm text-blue-200">
                      IISL
                    </p>
                    <h3 className="font-bold">Two Ways to Grow</h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                      <div
                        key={index}
                        className="rounded-2xl border border-white/10 bg-white/10 p-4"
                      >
                        <Icon size={21} className="mb-3 text-blue-200" />

                        <h4
                          className={`font-black leading-tight ${
                            stat.number === "Custom"
                              ? "text-xl sm:text-2xl"
                              : "text-2xl"
                          }`}
                        >
                          {stat.number}
                        </h4>

                        <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                          {stat.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="relative -mt-8 px-5 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/70 md:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="why-us-stat-card border-b border-slate-100 p-5 text-center transition hover:bg-slate-50 md:border-b-0 md:border-r last:border-r-0"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </div>

                <h3
                  className={`font-black leading-tight text-slate-900 ${
                    stat.number === "Custom"
                      ? "text-xl sm:text-2xl"
                      : "text-2xl"
                  }`}
                >
                  {stat.number}
                </h3>

                <p className="mt-1 text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              Our Two Services
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Practical Learning.
              <span className="block text-blue-600">
                Purposeful Digital Work.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              IISL brings together a training institute for learners and a
              digital agency for businesses. Both are based on understanding
              what people need and helping them take a practical next step.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Learners can explore computer, technology, digital marketing and
              language courses. Businesses can discuss websites, SEO,
              advertising, e-commerce and social media support.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Practical, trainer-guided learning",
                "Courses for different skill levels",
                "Digital services scoped to your goals",
                "Custom quotation based on project requirements",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-amber-500"
                  />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="relative">
            <div className="brand-gradient rounded-3xl p-1 shadow-2xl">
              <div className="rounded-[22px] bg-white p-7 sm:p-9">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Award size={28} />
                </div>

                <h3 className="text-2xl font-black text-slate-900">
                  Support for People and Businesses
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  Learn a useful skill with IISL, or partner with IISL Digital
                  to strengthen your online presence. We’ll help you understand
                  the next step that fits your goals.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <GraduationCap className="text-blue-600" size={22} />
                    <p className="mt-3 text-sm font-bold">
                      Institute
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <BriefcaseBusiness className="text-blue-600" size={22} />
                    <p className="mt-3 text-sm font-bold">
                      Digital Agency
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              For Learners & Businesses
            </span>

            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              Reasons to Choose
              <span className="text-blue-600"> IISL</span>
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From hands-on training to project-based digital support, we focus
              on practical work shaped around your goals.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="why-us-feature-card group rounded-3xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-black text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="bg-slate-50 px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
              A Practical Approach
            </span>

            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              Clear Steps for
              <span className="text-blue-600"> Better Outcomes</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Whether you want to learn or grow your business online, we start
              by understanding what you want to achieve.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border p-4 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-md ${
                    index === 0
                      ? "border-blue-200 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Target size={25} />
              </div>

              <div>
                <h3 className="text-xl font-black">How We Work</h3>
                <p className="text-sm text-slate-500">
                  Listen. Plan. Deliver. Grow.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {learningModel.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>

                      <p className="text-sm text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= LEARNING JOURNEY ================= */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              Our Process
            </span>

            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              From Your Goal to Your
              <span className="text-blue-600"> Next Step.</span>
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              A straightforward path for learners choosing a course and
              businesses planning a digital project.
            </p>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {learningSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={index}
                  className="why-us-journey-card relative rounded-3xl border border-slate-100 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-black text-blue-100">
                      {step.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-black">{step.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= STUDENT ENVIRONMENT ================= */}
      <section className="bg-slate-950 px-5 py-16 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-blue-200">
              Support That Fits Your Needs
            </span>

            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              Practical Support for
              <span className="text-blue-300"> Every Goal</span>
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-slate-300">
              Learners need a clear path to build skills. Businesses need
              digital work shaped around their audience and priorities. IISL
              supports both with practical guidance.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Courses in computer, technology and languages",
                "Practical learning with trainer guidance",
                "Websites, SEO and digital advertising",
                "E-commerce and social media services",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-amber-400"
                  />

                  <span className="text-sm font-medium text-slate-200 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <GraduationCap className="text-blue-300" size={28} />
              <h3 className="mt-5 text-xl font-black">Learn</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Develop skills through practice.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <BriefcaseBusiness className="text-blue-300" size={28} />
              <h3 className="mt-5 text-xl font-black">Plan</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Shape services around your goals.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <Code2 className="text-blue-300" size={28} />
              <h3 className="mt-5 text-xl font-black">Build</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Create skills or digital solutions.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <Rocket className="text-blue-300" size={28} />
              <h3 className="mt-5 text-xl font-black">Grow</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Move forward with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="brand-gradient mx-auto max-w-6xl overflow-hidden rounded-3xl p-8 text-center text-white shadow-2xl shadow-blue-500/20 sm:p-12 lg:p-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <Rocket size={30} />
          </div>

          <h2 className="mt-6 text-3xl font-black sm:text-4xl">
            Ready for Your Next Step?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Explore a practical course or discuss digital services for your
            business. IISL will help you find a next step that fits your goals.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/courses"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              View All Courses
              <BookOpen size={18} />
            </a>

            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-bold text-white transition hover:bg-white/20"
            >
              Explore Agency Services
              <BriefcaseBusiness size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER INFO ================= */}
      <section className="border-t border-slate-200 bg-slate-50 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-black text-slate-900">
              Indian Institute of Skills & Languages | IISL Digital
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Practical Learning • Digital Services • Growth
            </p>
          </div>

          <p className="text-sm text-slate-500">
            Skills for people. Digital growth for businesses.
          </p>
        </div>
      </section>
    </div>
  );
};

export default WhyUs;
