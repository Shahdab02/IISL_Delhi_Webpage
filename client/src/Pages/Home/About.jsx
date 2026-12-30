import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
} from "lucide-react";

const focusAreas = [
  {
    icon: GraduationCap,
    title: "Training Institute",
    eyebrow: "For learners",
    description:
      "Build practical computer, technology, digital marketing and language skills with trainer guidance in Rohini, Delhi.",
    link: "/courses",
    linkLabel: "Explore courses",
    isInstitute: true,
  },
  {
    icon: BriefcaseBusiness,
    title: "Digital Agency",
    eyebrow: "For businesses",
    description:
      "Grow your online presence with websites, SEO, digital advertising, e-commerce and social media support.",
    link: "/tech-service",
    linkLabel: "Explore agency services",
    isInstitute: false,
  },
];

const About = () => (
  <section className="bg-slate-50 px-5 py-12 text-slate-900 sm:px-8 lg:py-16">
    <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0B3D91]">
          About IISL
        </p>
        <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
          One IISL. Two ways to grow.
        </h2>
        <p className="mt-5 leading-7 text-slate-600">
          Based in Rohini, Delhi, IISL brings together a practical training
          institute for people and a digital agency for businesses. We help
          learners build useful skills and help organisations strengthen their
          online presence.
        </p>
        <p className="mt-4 leading-7 text-slate-600">
          Both sides share the same approach: understand your goals, focus on
          practical outcomes and provide guidance tailored to your needs.
        </p>
        <p className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-500">
          <MapPin size={18} className="shrink-0 text-[#0B3D91]" aria-hidden="true" />
          Rohini Sector 23, Delhi
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {focusAreas.map((area) => {
          const Icon = area.icon;

          return (
            <article
              key={area.title}
              className={`flex h-full flex-col rounded-3xl border p-6 sm:p-7 ${
                area.isInstitute
                  ? "border-amber-200 bg-white shadow-sm"
                  : "border-[#0B3D91]/20 bg-[#071b38] text-white shadow-lg"
              }`}
            >
              <div
                className={`flex size-12 items-center justify-center rounded-2xl ${
                  area.isInstitute
                    ? "bg-amber-100 text-amber-800"
                    : "bg-[#4DA3FF]/15 text-[#4DA3FF]"
                }`}
              >
                <Icon size={25} aria-hidden="true" />
              </div>
              <p
                className={`mt-5 text-xs font-bold uppercase tracking-[0.14em] ${
                  area.isInstitute ? "text-amber-800" : "text-[#8fc8ff]"
                }`}
              >
                {area.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                {area.title}
              </h3>
              <p
                className={`mt-3 flex-1 text-sm leading-6 ${
                  area.isInstitute ? "text-slate-600" : "text-white/70"
                }`}
              >
                {area.description}
              </p>
              <a
                href={area.link}
                className={`mt-6 inline-flex items-center gap-2 text-sm font-bold transition hover:gap-3 ${
                  area.isInstitute
                    ? "text-[#0B3D91]"
                    : "text-[#8fc8ff]"
                }`}
              >
                {area.linkLabel}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default About;
