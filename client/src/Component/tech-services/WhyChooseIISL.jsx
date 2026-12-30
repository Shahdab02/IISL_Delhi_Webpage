import { motion } from "framer-motion";
import {
  Users,
  Lightbulb,
  Target,
  ShieldCheck,
  Headset,
  TrendingUp,
  Code2,
  Handshake,
} from "lucide-react";

const advantages = [
  {
    icon: Target,
    title: "Strategy First",
    description:
      "We understand your business goals and create digital strategies focused on meaningful results.",
  },
  {
    icon: Code2,
    title: "Technology Expertise",
    description:
      "Modern websites and digital solutions built with reliable technologies and thoughtful design.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "Work with a team that values collaboration, communication and understanding your requirements.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Fresh ideas and creative execution that help your brand stand out in a competitive market.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "We focus on quality, functionality, responsive experiences and attention to detail.",
  },
  {
    icon: Headset,
    title: "Ongoing Support",
    description:
      "Get assistance and guidance throughout your digital journey, even after project delivery.",
  },
  {
    icon: TrendingUp,
    title: "Growth Oriented",
    description:
      "Solutions designed to strengthen your online presence and support long-term business growth.",
  },
  {
    icon: Handshake,
    title: "Transparent Process",
    description:
      "Clear communication, project updates and a collaborative approach at every stage.",
  },
];

export default function WhyChooseIISL() {
  return (
    <section className="relative overflow-hidden bg-slate-50 px-5 py-16 sm:px-8 lg:px-12">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
            Why Choose IISL
          </span>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#071b38] sm:text-4xl lg:text-5xl">
            Your Digital Growth,
            <span className="text-[#0B3D91]"> Our Commitment</span>
          </h2>

          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            We combine technology, creativity and business understanding to
            deliver digital solutions that move your organization forward.
          </p>
        </motion.div>

        {/* Advantage Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.08,
                }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0B3D91] transition-all duration-300 group-hover:bg-[#0B3D91] group-hover:text-white">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#071b38]">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
