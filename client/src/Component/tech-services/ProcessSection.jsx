import { motion } from "framer-motion";
import {
  MessageCircle,
  ClipboardList,
  Lightbulb,
  Code2,
  Rocket,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Initial Discussion",
    description:
      "Tell us about your business, requirements, challenges and digital goals.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Requirement Analysis",
    description:
      "We understand your needs, analyze the project scope and identify the right solution.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Strategy & Planning",
    description:
      "Our team prepares a suitable approach, project roadmap and custom proposal.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Development & Execution",
    description:
      "We bring the plan to life through design, development, testing and implementation.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We deliver the project and provide guidance and support for the next stage of growth.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  return (
    <section className="overflow-hidden bg-white px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0B3D91]">
            How We Work
          </span>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#071b38] sm:text-4xl lg:text-5xl">
            From Your Idea to
            <span className="text-[#0B3D91]"> Digital Reality</span>
          </h2>

          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            A clear and collaborative process designed to turn your requirements
            into practical digital solutions.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Desktop Line */}
          <div className="absolute left-[10%] right-[10%] top-10 hidden h-0.5 bg-blue-100 lg:block" />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  className="relative text-center"
                >
                  {/* Icon */}
                  <div className="relative z-10 mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-[#0B3D91] text-white shadow-lg shadow-blue-900/15 transition-transform duration-300 hover:scale-110">
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  {/* Step Number */}
                  <span className="mb-3 inline-block text-sm font-extrabold tracking-widest text-[#4DA3FF]">
                    STEP {step.number}
                  </span>

                  <h3 className="mb-3 text-lg font-bold text-[#071b38]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  {index !== steps.length - 1 && (
                    <div className="mt-5 flex justify-center text-blue-300 lg:hidden">
                      <ArrowRight size={20} className="rotate-90" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
