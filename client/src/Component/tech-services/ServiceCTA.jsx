import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone, CheckCircle2 } from "lucide-react";

export default function ServiceCTA({
  title = "Ready to Grow Your Business Digitally?",
  description = "Tell us what you want to achieve. We'll recommend the right scope of support and prepare a customised quote around your requirements.",
  serviceName = "Digital Services",
}) {
  const whatsappMessage = encodeURIComponent(
    `Hello IISL, I am interested in your ${serviceName}. I would like to discuss my requirements and get a custom quotation.`,
  );

  const whatsappLink = `https://wa.me/919310772538?text=${whatsappMessage}`;

  return (
    <section className="px-5 py-12 sm:px-8 lg:px-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#071b38] px-7 py-10 sm:px-12 lg:px-16 lg:py-16">
        {/* Background Effects */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-10">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-5 inline-flex rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Let's Work Together
            </span>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>

            <p className="mb-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {description}
            </p>

            <div className="mb-9 flex flex-wrap gap-x-6 gap-y-3">
              {[
                "Tailored to Your Goals",
                "Custom Pricing, Clear Scope",
                "Dedicated Expert Support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-slate-200"
                >
                  <CheckCircle2 size={17} className="text-[#4DA3FF]" />
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#4DA3FF] px-7 py-4 font-bold text-[#071b38] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                <MessageCircle size={20} />
                Get Your Tailored Quote
                <ArrowUpRight size={19} />
              </a>

              <a
                href="tel:+919310772538"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/25 px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                <Phone size={19} />
                Call Our Team
              </a>
            </div>
          </motion.div>

          {/* Enquiry Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl border border-white/15 bg-white/10 p-7 shadow-2xl backdrop-blur-xl sm:p-9"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4DA3FF] text-[#071b38]">
              <MessageCircle size={27} />
            </div>

            <h3 className="mb-3 text-2xl font-bold text-white">
              Your Goals, Your Custom Plan
            </h3>

            <p className="mb-7 text-sm leading-7 text-slate-300">
              Share your requirements and we'll recommend the right support.
              Your quote will be based on the scope, deliverables and timeline.
            </p>

            <div className="mb-7 space-y-4 border-y border-white/10 py-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-300">Pricing</span>
                <span className="text-sm font-semibold text-white">
                  Based on Your Requirements
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-300">Plan</span>
                <span className="text-sm font-semibold text-white">
                  Tailored to Your Goals
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-300">Consultation</span>
                <span className="text-sm font-semibold text-white">
                  Focused on Your Needs
                </span>
              </div>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 font-bold text-[#071b38] transition-all hover:bg-blue-100"
            >
              Discuss Your Requirements
              <ArrowUpRight size={19} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
