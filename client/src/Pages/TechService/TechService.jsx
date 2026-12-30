import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import ServiceGrid from "../../Component/tech-services/ServiceGrid";
import IndustriesSection from "../../Component/tech-services/IndustriesSection";
import WhyChooseIISL from "../../Component/tech-services/WhyChooseIISL";
import ProcessSection from "../../Component/tech-services/ProcessSection";
import ServiceCTA from "../../Component/tech-services/ServiceCTA";

import { serviceCategories } from "./serviceData";

export default function TechServices() {
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#071b38] px-5 py-16 sm:px-8 lg:min-h-[680px] lg:px-12">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=90"
          alt="Modern digital agency workspace"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071b38] via-[#071b38]/95 to-[#071b38]/50" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
              <Sparkles size={15} />
              IISL Digital Solutions
            </span>

            <h1 className="mb-7 text-4xl font-extrabold leading-[1.15] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Build Your Brand.
              <br />
              <span className="text-[#4DA3FF]">Grow Your Business.</span>
            </h1>

            <p className="mb-9 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              From professional website development to digital marketing, SEO
              and business growth solutions, IISL helps transform your ideas
              into a stronger digital presence.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/919310772538?text=Hello%20IISL%2C%20I%20want%20to%20discuss%20my%20digital%20service%20requirements."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#4DA3FF] px-7 py-4 font-bold text-[#071b38] transition-all hover:-translate-y-1 hover:bg-white"
              >
                <MessageCircle size={19} />
                Discuss Your Project
                <ArrowRight size={19} />
              </a>

              <a
                href="#our-services"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition-all hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>

            <p className="mt-7 text-sm text-slate-400">
              Custom solutions · Enquiry-based pricing · Business-focused
              execution
            </p>
          </motion.div>

          {/* Hero Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="overflow-hidden rounded-[2rem] border border-white/20 p-3 shadow-2xl shadow-black/30">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=90"
                alt="Digital team collaborating"
                className="h-[440px] w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -left-10 max-w-xs rounded-2xl border border-white/20 bg-white p-5 shadow-2xl">
              <p className="text-sm font-semibold text-slate-500">
                Your Business
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#071b38]">
                Deserves a Digital Edge.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <div id="our-services" className="scroll-mt-20">
        <ServiceGrid
          services={serviceCategories}
          subtitle="What We Do"
          title="Complete Digital Solutions Under One Roof"
          description="Explore our range of digital services. Each solution can be tailored to your business requirements, industry and growth objectives."
        />
      </div>

      {/* INDUSTRIES */}
      <IndustriesSection />

      {/* WHY IISL */}
      <WhyChooseIISL />

      {/* PROCESS */}
      <ProcessSection />

      {/* CTA */}
      <ServiceCTA
        title="Let's Build Something Great Together."
        description="Have a project in mind? Share your requirements with IISL and get a customised digital solution with an enquiry-based quotation."
        serviceName="Digital Agency Services"
      />
    </main>
  );
}
