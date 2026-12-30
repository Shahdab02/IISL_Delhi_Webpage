import { motion } from "framer-motion";
import {
  GraduationCap,
  ShoppingBag,
  HeartPulse,
  Building2,
  Utensils,
  Factory,
  BriefcaseBusiness,
  Landmark,
  Plane,
  Laptop,
  Home,
  Dumbbell,
} from "lucide-react";

const iconMap = {
  GraduationCap,
  ShoppingBag,
  HeartPulse,
  Building2,
  Utensils,
  Factory,
  BriefcaseBusiness,
  Landmark,
  Plane,
  Laptop,
  Home,
  Dumbbell,
};

const industryImages = [
  {
    name: "Education & Training",
    image: "photo-1509062522246-3755977927d7",
    icon: "GraduationCap",
  },
  {
    name: "Retail & E-commerce",
    image: "photo-1556742049-0cfed4f6a45d",
    icon: "ShoppingBag",
  },
  {
    name: "Healthcare",
    image: "photo-1576091160399-112ba8d25d1d",
    icon: "HeartPulse",
  },
  {
    name: "Real Estate",
    image: "photo-1486406146926-c627a92ad1ab",
    icon: "Building2",
  },
  {
    name: "Food & Hospitality",
    image: "photo-1414235077428-338989a2e8c0",
    icon: "Utensils",
  },
  {
    name: "Manufacturing",
    image: "photo-1567789884554-0b844b597180",
    icon: "Factory",
  },
  {
    name: "Professional Services",
    image: "photo-1497366754035-f200968a6e72",
    icon: "BriefcaseBusiness",
  },
  {
    name: "NGOs & Non-Profits",
    image: "photo-1531206715517-5c0ba140b2b8",
    icon: "Landmark",
  },
  {
    name: "Travel & Tourism",
    image: "photo-1488646953014-85cb44e25828",
    icon: "Plane",
  },
  {
    name: "Technology & IT",
    image: "photo-1518770660439-4636190af475",
    icon: "Laptop",
  },
  {
    name: "Construction",
    image: "photo-1503387762-592deb58ef4e",
    icon: "Home",
  },
  {
    name: "Fitness & Wellness",
    image: "photo-1534438327276-14e5300c3a48",
    icon: "Dumbbell",
  },
];

export default function IndustriesSection() {
  return (
    <section className="bg-[#071b38] px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            Industries We Serve
          </span>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Digital Solutions for
            <span className="text-[#4DA3FF]"> Every Industry</span>
          </h2>

          <p className="text-base leading-8 text-slate-300 sm:text-lg">
            We help businesses, institutions and organizations build a stronger
            digital presence with solutions tailored to their industry and
            goals.
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {industryImages.map((industry, index) => {
            const Icon = iconMap[industry.icon] || Building2;

            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.08,
                }}
                whileHover={{ y: -7 }}
                className="group relative h-64 overflow-hidden rounded-2xl border border-white/10"
              >
                <img
                  src={`https://images.unsplash.com/${industry.image}?auto=format&fit=crop&w=700&q=85`}
                  alt={industry.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071b38] via-[#071b38]/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-[#4DA3FF]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {industry.name}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
