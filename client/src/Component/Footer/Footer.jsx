import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import logo from "../../assets/optimized/logo.jpg";
import { serviceCategories } from "../../Pages/TechService/serviceData";

const featuredServiceCategories = serviceCategories.slice(0, 6);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-10 bg-[#071b38] text-white md:mt-16">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={logo}
                alt="IISL"
                width="300"
                height="300"
                loading="lazy"
                decoding="async"
                className="h-14 w-auto rounded-lg object-contain"
              />
              <div>
                <h3 className="text-2xl font-black tracking-tight text-white">
                  IISL
                </h3>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4DA3FF]">
                  Training Institute + Digital Agency
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-6 text-white/70 sm:mt-6 sm:leading-7">
              IISL brings together practical, career-focused training for
              learners and digital services that help businesses build and grow
              their online presence.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-5 border-t border-white/10 pt-6 sm:mt-10 sm:gap-8 sm:pt-8 lg:grid-cols-3">
              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white sm:mb-4 sm:text-sm">
                  Quick Links
                </h4>
                <ul className="space-y-2.5 text-xs leading-5 text-white/65 sm:space-y-3 sm:text-sm">
                  <li><Link to="/about" className="transition-colors hover:text-[#4DA3FF]">About</Link></li>
                  <li><Link to="/courses" className="transition-colors hover:text-[#4DA3FF]">Courses</Link></li>
                  <li><Link to="/tech-service" className="transition-colors hover:text-[#4DA3FF]">Digital Agency Services</Link></li>
                  <li><Link to="/careers" className="transition-colors hover:text-[#4DA3FF]">Careers</Link></li>
                  <li><Link to="/contact" className="transition-colors hover:text-[#4DA3FF]">Contact</Link></li>
                  <li><a href="https://blog.iisldelhi.com/" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#4DA3FF]">IISL Blog</a></li>
                </ul>
              </div>

              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white sm:mb-4 sm:text-sm">
                  Programs
                </h4>
                <ul className="space-y-2.5 text-xs leading-5 text-white/65 sm:space-y-3 sm:text-sm">
                  <li><a href="#" className="transition-colors hover:text-[#4DA3FF]">Professional Courses</a></li>
                  <li><a href="#" className="transition-colors hover:text-[#4DA3FF]">Career Guidance</a></li>
                  <li><a href="#" className="transition-colors hover:text-[#4DA3FF]">Live Projects</a></li>
                  <li><a href="#" className="transition-colors hover:text-[#4DA3FF]">Placement Support</a></li>
                  <li><a href="#" className="transition-colors hover:text-[#4DA3FF]">Admission Help</a></li>
                  <li><Link to="/contact" className="transition-colors hover:text-[#4DA3FF]">Course Enquiry</Link></li>
                </ul>
              </div>

              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:p-5 lg:col-span-1 lg:border-0 lg:bg-transparent lg:p-0">
                <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                    Tech Services
                  </h4>
                  <Link
                    to="/tech-service"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4DA3FF] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#4DA3FF]"
                  >
                    View all
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs leading-5 text-white/70 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-2 sm:text-sm lg:grid-cols-1 lg:gap-y-1">
                  {featuredServiceCategories.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/tech-services/${service.slug}`}
                        className="block rounded-md px-2 py-1 transition-colors hover:bg-white/[0.06] hover:text-[#4DA3FF] focus-visible:outline-2 focus-visible:outline-[#4DA3FF]"
                      >
                        {service.shortTitle ?? service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
            <h4 className="text-lg font-bold text-white">Contact Us</h4>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:mt-6 sm:gap-5">
              <div className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-[#4DA3FF]" />
                <p className="text-sm leading-6 text-white/70">
                  Rohini Sector 23, Delhi
                  <br />
                  Near Govt. School
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={19} className="mt-0.5 shrink-0 text-[#4DA3FF]" />
                <div className="space-y-1 text-sm text-white/70">
                  <a href="tel:+919310772538" className="block transition-colors hover:text-white">
                    +91-9310772538
                  </a>
                  <a href="tel:+918810282586" className="block transition-colors hover:text-white">
                    +91-8810282586
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={19} className="mt-0.5 shrink-0 text-[#4DA3FF]" />
                <a
                  href="mailto:iisldelhi@gmail.com"
                  className="break-all text-sm text-white/70 transition-colors hover:text-white"
                >
                  iisldelhi@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 size={19} className="mt-0.5 shrink-0 text-[#4DA3FF]" />
                <p className="text-sm leading-6 text-white/70">
                  Monday – Saturday
                  <br />
                  10:00 AM – 7:00 PM
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8 sm:pt-6">
              <h5 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                Follow Us
              </h5>
              <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
                <a
                  href="https://wa.me/919310772538"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 transition-colors hover:border-[#4DA3FF] hover:text-white sm:px-4 sm:text-sm"
                >
                  <MessageCircle
                    size={17}
                    aria-hidden="true"
                    className="text-[#25D366]"
                  />
                  WhatsApp
                </a>
                <a
                  href="https://www.instagram.com/iisl_delhi/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 transition-colors hover:border-[#4DA3FF] hover:text-white sm:px-4 sm:text-sm"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-[17px] fill-none"
                    stroke="url(#instagram-gradient)"
                    strokeWidth="1.8"
                  >
                    <defs>
                      <linearGradient id="instagram-gradient" x1="0" y1="24" x2="24" y2="0">
                        <stop offset="0%" stopColor="#FFDC80" />
                        <stop offset="50%" stopColor="#F56040" />
                        <stop offset="100%" stopColor="#C13584" />
                      </linearGradient>
                    </defs>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="0.75"
                      fill="url(#instagram-gradient)"
                      stroke="none"
                    />
                  </svg>
                  Instagram 
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61594584294014"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 transition-colors hover:border-[#4DA3FF] hover:text-white sm:px-4 sm:text-sm"
                >
                  <span aria-hidden="true" className="text-base font-black leading-none text-[#1877F2]">
                    f
                  </span>
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:text-sm">
          <p>© {currentYear} IISL. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">Terms & Conditions</Link>
            <Link to="/contact" className="transition-colors hover:text-white">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


