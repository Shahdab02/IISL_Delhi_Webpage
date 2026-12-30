import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Search,
  Megaphone,
  Target,
  ShoppingBag,
  Camera,
  Palette,
  PenLine,
  Settings,
  BarChart3,
  Landmark,
} from "lucide-react";

const iconMap = {
  Code2,
  Search,
  Megaphone,
  Target,
  ShoppingBag,
  Camera,
  Palette,
  PenLine,
  Settings,
  BarChart3,
  Landmark,
};

export default function ServiceCard({ service, index = 0 }) {
  const Icon = iconMap[service.icon] || Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.1,
        ease: "easeOut",
      }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl"
    >
      <Link to={`/tech-services/${service.slug}`} className="block">
        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-slate-100">
          <img
            src={service.image || service.heroImage}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#071b38]/80 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0B3D91] shadow-lg">
            <Icon size={23} />
          </div>

          <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1 text-xs font-semibold text-[#071b38] backdrop-blur">
            IISL Digital
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="text-xl font-bold text-[#071b38] transition-colors group-hover:text-[#0B3D91]">
              {service.title}
            </h3>

            <ArrowUpRight
              size={22}
              className="shrink-0 text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0B3D91]"
            />
          </div>

          <p className="mb-5 line-clamp-3 text-sm leading-7 text-slate-600">
            {service.description}
          </p>

          {/* Features */}
          {service.features?.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {service.features.slice(0, 3).map((feature, i) => (
                <span
                  key={i}
                  className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#0B3D91]"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-sm font-semibold text-[#0B3D91]">
              Explore Service
            </span>

            <span className="text-xs font-medium text-slate-400">
              Custom Pricing
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
