import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  Code2,
  Globe2,
  Layers3,
  Megaphone,
  MessageCircle,
  PenLine,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import iislLogo from "../../assets/optimized/logo.jpg";

const WHATSAPP_NUMBER = "919310772538";
const PHONE_NUMBER = "+919310772538";
const serviceFilterLinkClass =
  "min-h-11 shrink-0 snap-start whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-[#0B3D91] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4DA3FF] sm:rounded-lg sm:border-b-2 sm:border-transparent sm:hover:border-[#4DA3FF] sm:hover:bg-transparent";

const agencyServiceCards = [
  { icon: Code2, title: "Websites", position: "left-0 top-[15%]", delay: "0s" },
  { icon: Search, title: "SEO", position: "right-0 top-[15%]", delay: "0.8s" },
  {
    icon: Megaphone,
    title: "Google Ads",
    position: "right-0 top-[45%]",
    delay: "1.6s",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    position: "right-0 bottom-[7%]",
    delay: "2.4s",
  },
  {
    icon: PenLine,
    title: "Social Media",
    position: "left-0 bottom-[7%]",
    delay: "1.2s",
  },
  { icon: BarChart3, title: "Meta Ads", position: "left-0 top-[45%]", delay: "2s" },
];

const seoPackages = [
  {
    name: "SEO Basic",
    icon: Search,
    tagline: "Build a strong foundation for online visibility.",
    description: "A strong starting point to make your website easier to find.",
    features: [
      "Keyword research",
      "On-page SEO",
      "Meta title and description optimization",
      "Image optimization",
      "Sitemap and Google Search Console setup/check",
      "Monthly performance report",
    ],
  },
  {
    name: "SEO Growth",
    icon: Search,
    tagline: "Turn steady visibility into lasting growth.",
    description: "Consistent local visibility and content for steady growth.",
    features: [
      "Complete on-page SEO for the agreed scope",
      "Local SEO optimization",
      "Google Business Profile optimization",
      "Keyword and competitor research",
      "4 SEO blog posts per month",
      "Technical SEO check",
      "Monthly performance reports",
    ],
  },
  {
    name: "SEO Professional",
    icon: Search,
    tagline: "Compete stronger and reach the right audience.",
    description: "A deeper SEO program for businesses ready to compete.",
    features: [
      "Advanced on-page and technical SEO",
      "8 SEO blog posts per month",
      "Local SEO improvements",
      "Internal linking optimization",
      "Schema markup where applicable",
      "Competitor analysis",
      "Quality backlink outreach",
      "Monthly reports",
    ],
  },
  {
    name: "SEO Premium",
    icon: Search,
    tagline: "Lead with authority and dominate the search space.",
    description: "A comprehensive strategy for long-term reach and authority.",
    featured: true,
    features: [
      "Advanced technical SEO",
      "12 SEO content pieces",
      "Multi-location SEO strategy",
      "Competitor and backlink-gap analysis",
      "Keyword tracking",
      "Conversion improvement recommendations",
      "Monthly strategy meeting",
    ],
  },
  {
    name: "Local SEO",
    icon: Search,
    tagline: "Help nearby customers discover your business.",
    description:
      "A focused local search option for businesses serving specific areas or neighbourhoods.",
    features: [
      "Local keyword and competitor review",
      "Google Business Profile improvements",
      "Business details and citation consistency review",
      "Location page recommendations",
      "Local visibility reporting",
    ],
  },
  {
    name: "Technical SEO",
    icon: Search,
    tagline: "Improve the foundations search engines rely on.",
    description:
      "Identify and prioritize technical issues affecting crawlability, usability, and search visibility.",
    features: [
      "Technical website audit",
      "Crawlability and indexation review",
      "Page speed and mobile usability recommendations",
      "Structured data review where applicable",
      "Prioritized technical action plan",
    ],
  },
  {
    name: "E-commerce SEO",
    icon: Search,
    tagline: "Make product and category pages easier to find.",
    description:
      "SEO support tailored to online stores, product discovery, and category visibility.",
    features: [
      "Product and category keyword research",
      "Product page on-page recommendations",
      "Category structure and internal linking review",
      "Product metadata and image guidance",
      "Organic visibility reporting",
    ],
  },
  {
    name: "Content SEO",
    icon: Search,
    tagline: "Build useful content around what customers search for.",
    description:
      "Plan search-led content that answers audience questions and supports your business goals.",
    features: [
      "Topic and search intent research",
      "Content calendar recommendations",
      "SEO briefs for agreed content",
      "Existing content optimization",
      "Content performance review",
    ],
  },
  {
    name: "Multi-location SEO",
    icon: Search,
    tagline: "Bring consistent local visibility to every location.",
    description:
      "Coordinate local search foundations for businesses operating across multiple service areas.",
    features: [
      "Location and service-area keyword mapping",
      "Location page structure recommendations",
      "Google Business Profile consistency review",
      "Local listing and citation checks",
      "Location-level performance reporting",
    ],
  },
  {
    name: "SEO Audit & Action Plan",
    icon: Search,
    tagline: "Know what to fix first and why it matters.",
    description:
      "Get a practical review of your current search presence with prioritized next steps.",
    features: [
      "On-page and technical SEO review",
      "Keyword and competitor snapshot",
      "Content and internal linking assessment",
      "Priority recommendations by impact",
      "Review meeting to discuss next steps",
    ],
  },
];

const websitePackages = [
  {
    name: "Starter Website",
    tagline: "Your professional online presence starts here.",
    description: "Everything you need to get your business online professionally.",
    icon: Globe2,
    features: [
      "Professional website design",
      "Mobile-responsive layout",
      "Contact form",
      "Social media integration",
      "WhatsApp and click-to-call integration",
      "Website deployment",
      "4 AI-generated posts and 2 videos",
    ],
  },
  {
    name: "Business Website",
    tagline: "Make every visitor a confident customer.",
    description: "A custom business presence with the content to bring it to life.",
    icon: Layers3,
    features: [
      "Custom website design",
      "Mobile-friendly, responsive pages",
      "Enquiry and contact form",
      "WhatsApp integration",
      "Gallery and testimonials",
      "Blog and video section",
      "Social media integration and deployment",
      "6 AI-generated posts and 4 videos",
    ],
  },
  {
    name: "Premium Website",
    tagline: "A standout experience for an ambitious brand.",
    description: "A tailored experience for brands that need more flexibility.",
    icon: Sparkles,
    featured: true,
    features: [
      "One-to-one custom UI/UX",
      "Advanced animations and interactions",
      "Content sections",
      "Blog and video management",
      "Enquiry form",
      "Third-party and analytics integration",
      "8 AI-generated posts and 6 videos",
    ],
  },
  {
    name: "E-commerce Website",
    tagline: "Turn your store into a complete selling platform.",
    description: "A complete online store to showcase and sell your products.",
    icon: ShoppingBag,
    features: [
      "Online product store",
      "Product and category management",
      "Shopping cart and checkout",
      "Payment integration",
      "Order management",
      "Admin dashboard",
      "Responsive design",
      "10 AI-generated posts and 8 videos",
    ],
  },
  {
    name: "Landing Page Website",
    tagline: "Give one campaign one clear destination.",
    description:
      "A focused landing page to explain a service, promote an offer, or collect enquiries.",
    icon: Globe2,
    features: [
      "Single-page campaign-focused design",
      "Responsive mobile-first layout",
      "Lead enquiry form",
      "WhatsApp and click-to-call actions",
      "Analytics integration option",
    ],
  },
  {
    name: "Portfolio Website",
    tagline: "Showcase your work with a professional online presence.",
    description:
      "A personal or creative portfolio designed to present your work, experience, and contact details.",
    icon: Layers3,
    features: [
      "Custom portfolio homepage",
      "Project and work showcase",
      "About and experience section",
      "Contact and social links",
      "Responsive design and deployment",
    ],
  },
  {
    name: "Education & Institute Website",
    tagline: "Help learners and parents find the information they need.",
    description:
      "A structured website for schools, tutors, coaching centres, and training institutes.",
    icon: Layers3,
    features: [
      "Course and programme pages",
      "Admission enquiry form",
      "Faculty, facility, and about sections",
      "Student testimonials and gallery",
      "WhatsApp and contact integration",
    ],
  },
  {
    name: "Local Business Website",
    tagline: "Make it easy for nearby customers to reach you.",
    description:
      "A clear business website with service information, location details, and direct contact options.",
    icon: Globe2,
    features: [
      "Business and service pages",
      "Location and map integration",
      "Click-to-call and WhatsApp buttons",
      "Customer review and gallery sections",
      "Mobile-responsive design",
    ],
  },
  {
    name: "Appointment Booking Website",
    tagline: "Let customers request a time online.",
    description:
      "A service-business website with appointment request and customer enquiry flows.",
    icon: Layers3,
    features: [
      "Service and availability information",
      "Appointment request form",
      "Email or WhatsApp enquiry routing",
      "Staff and service details",
      "Responsive design",
    ],
  },
  {
    name: "Website Redesign",
    tagline: "Refresh your website for your next stage of growth.",
    description:
      "A visual and usability refresh for an existing business website, scoped to your goals.",
    icon: Sparkles,
    features: [
      "Existing website review",
      "Updated visual design and page structure",
      "Mobile usability improvements",
      "Content and call-to-action refinement",
      "Redesign implementation and deployment",
    ],
  },
];

const googleAdsPackages = [
  {
    name: "Starter Plan",
    tagline: "Launch smarter and start reaching customers.",
    description: "Launch with a clear search campaign foundation and hands-on optimization.",
    icon: Megaphone,
    features: [
      "2 campaign setups",
      "10 keywords researched",
      "4 ad creatives",
      "Google Search Ads",
      "Basic competitor analysis",
      "WhatsApp lead integration",
      "Weekly performance report",
      "15 days of optimization support",
    ],
  },
  {
    name: "Growth Plan",
    tagline: "Improve performance, leads, and conversions.",
    description: "Improve lead quality and campaign performance with testing and remarketing.",
    icon: Megaphone,
    featured: true,
    features: [
      "Everything in Starter",
      "Advanced audience targeting",
      "10 ad creations",
      "A/B testing",
      "Conversion tracking",
      "Lead quality optimization",
      "CTR optimization",
      "Remarketing audience setup",
    ],
  },
  {
    name: "Premium Plan",
    tagline: "Scale your reach with a strategy built for results.",
    description: "A strategic campaign program focused on optimization and scaling.",
    icon: Megaphone,
    features: [
      "Everything in Growth",
      "Advanced campaign strategy",
      "20 ad creations",
      "A/B testing and optimization",
      "Priority support",
      "High-converting ad copywriting",
      "Dedicated account manager",
      "ROI scaling strategy",
    ],
  },
];

const metaAdsPackages = [
  {
    name: "Starter Plan",
    tagline: "Create your first campaign with confidence.",
    description: "Get your first Meta ad campaign set up and ready to reach the right audience.",
    icon: Megaphone,
    features: [
      "Meta Ads setup",
      "Audience research",
      "5 ad creatives",
      "Campaign management",
      "Basic report and analysis",
      "5 AI video creatives",
      "10 posts",
    ],
  },
  {
    name: "Growth Plan",
    tagline: "Grow faster with smarter targeting and creative.",
    description: "Build on your campaigns with advanced targeting, testing, and conversion tracking.",
    icon: Megaphone,
    featured: true,
    features: [
      "Everything in Starter",
      "Advanced audience targeting",
      "10 ad creatives",
      "A/B testing",
      "Conversion tracking",
      "10 AI video creatives",
      "20 posts",
    ],
  },
  {
    name: "Performance Plan",
    tagline: "Scale campaigns and maximize every opportunity.",
    description: "Scale campaigns with deeper strategy, conversion tools, and more creative.",
    icon: Megaphone,
    features: [
      "Everything in Growth",
      "Advanced campaign strategy",
      "15 ad creatives",
      "A/B testing and scaling campaigns",
      "Conversion API setup",
      "20 AI video creatives",
      "30 posts + 5 offer posts",
    ],
  },
];

const additionalServicePackages = [
  {
    id: "ecommerce-management",
    name: "E-commerce Management",
    tagline: "Keep your store fresh, organized, and ready to sell.",
    description: "Keep your online store organized, current, and ready to serve customers.",
    icon: ShoppingBag,
    features: [
      "Storefront and product catalog review",
      "Product listing, pricing, and inventory updates",
      "Order and returns workflow coordination",
      "Promotions and merchandising calendar",
      "Store performance review and action plan",
    ],
  },
  {
    id: "political-campaigns",
    name: "Political Campaign Management",
    tagline: "Deliver one clear, consistent campaign message.",
    description: "Coordinate clear, consistent campaign communications across digital channels.",
    icon: Megaphone,
    features: [
      "Campaign objectives and channel plan",
      "Public-facing content calendar",
      "Creative and copy coordination",
      "Paid campaign setup and monitoring",
      "Compliance-conscious publishing",
      "Performance reporting and rapid-response coordination",
    ],
  },
  {
    id: "social-media-management",
    name: "Social Media Management",
    tagline: "Build a memorable presence that keeps people engaged.",
    description: "Build a consistent social presence with planned content and regular insights.",
    icon: PenLine,
    features: [
      "Platform audit and brand voice",
      "Content strategy and monthly calendar",
      "Branded posts and short-form content",
      "Caption writing and scheduled publishing",
      "Community monitoring guidelines",
      "Performance reporting and recommendations",
    ],
  },
  {
    id: "website-maintenance",
    name: "Website Maintenance & Support",
    tagline: "Keep your website current and running smoothly.",
    description:
      "Ongoing updates and practical support to help keep your business website reliable.",
    icon: Code2,
    features: [
      "Content and page updates",
      "Plugin and platform update coordination",
      "Routine website health checks",
      "Form and enquiry flow checks",
      "Backup and recovery planning",
    ],
  },
  {
    id: "landing-pages",
    name: "Landing Pages & Lead Generation",
    tagline: "Give every campaign a focused place to convert.",
    description:
      "Campaign landing pages designed around one clear offer, audience, and enquiry action.",
    icon: Globe2,
    features: [
      "Campaign-focused landing page design",
      "Mobile-first page layout",
      "Lead and enquiry form integration",
      "WhatsApp and click-to-call actions",
      "Conversion tracking options",
    ],
  },
  {
    id: "brand-design",
    name: "Brand Identity & Graphic Design",
    tagline: "Make your business look consistent everywhere.",
    description:
      "Create a recognisable visual identity and on-brand creative assets for your business.",
    icon: Sparkles,
    features: [
      "Brand direction and visual references",
      "Logo and identity design options",
      "Social media and campaign creatives",
      "Brand colour and typography guidance",
      "Digital-ready asset handover",
    ],
  },
  {
    id: "content-creation",
    name: "Content Creation",
    tagline: "Turn your ideas into content people can understand.",
    description:
      "Plan and create useful digital content that communicates your offer clearly across channels.",
    icon: PenLine,
    features: [
      "Content themes and monthly planning",
      "Social post design and captions",
      "Short-form video and reel concepts",
      "Website and campaign copywriting",
      "Content review and publishing coordination",
    ],
  },
  {
    id: "analytics-tracking",
    name: "Analytics & Conversion Tracking",
    tagline: "See what visitors do and where enquiries come from.",
    description:
      "Set up practical measurement for website activity, campaign performance, and enquiry actions.",
    icon: BarChart3,
    features: [
      "Analytics account and property setup",
      "Key event and enquiry tracking",
      "Campaign UTM planning",
      "Conversion tracking coordination",
      "Performance insights and next-step recommendations",
    ],
  },
];

const agencyStats = [
  {
    value:
      websitePackages.length +
      seoPackages.length +
      googleAdsPackages.length +
      metaAdsPackages.length,
    suffix: "+",
    label: "Service packages",
  },
  {
    value: 50,
    suffix: "+",
    label: "Happy clients",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Support available",
  },
  {
    value: websitePackages.length,
    label: "Website package options",
  },
  {
    value: seoPackages.length,
    label: "SEO plans",
  },
  {
    value: googleAdsPackages.length + metaAdsPackages.length,
    label: "Ads campaign plans",
  },
];

const clientReviews = [
  {
    name: "Vertex Intelligence Services",
    type: "Technology services",
    description:
      "Professional company website presenting expertise, solutions and business services.",
    url: "https://vertexintelligenceservices.com/",
  },
  {
    name: "The Second Chance Marriage",
    type: "Matrimonial platform",
    description:
      "A complete online matrimonial platform for profiles, memberships and success stories.",
    url: "https://thesecondchancemarriage.com/",
  },
  {
    name: "Konark Footwear India",
    type: "Manufacturing & B2B",
    description:
      "A product and enquiry website for memory foam insoles, OEM buyers and bulk orders.",
    url: "https://konarkfootwearindia.com/",
  },
  {
    name: "Nav Chetna Charitable Trust",
    type: "Charitable organization",
    description:
      "A welfare organization website highlighting community programs, impact and volunteer support.",
    url: "https://navchetnacharitabletrust.com/",
  },
];

function LiveAgencyStat({ value, suffix = "", label }) {
  const [count, setCount] = useState(0);
  const statRef = useRef(null);

  useEffect(() => {
    const statElement = statRef.current;
    if (!statElement) return undefined;

    let animationFrame;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      animationFrame = window.requestAnimationFrame(() => setCount(value));
      return () => window.cancelAnimationFrame(animationFrame);
    }

    let observer;
    let counterInterval;
    const startAnimation = () => {
      const duration = 1400;
      const stepDuration = Math.max(20, duration / value);
      counterInterval = window.setInterval(() => {
        setCount((currentCount) => {
          if (currentCount >= value) {
            window.clearInterval(counterInterval);
            return value;
          }
          return currentCount + 1;
        });
      }, stepDuration);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(statElement);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
      window.clearInterval(counterInterval);
    };
  }, [value]);

  return (
    <div
      ref={statRef}
      className="rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-5 text-center transition duration-300 hover:-translate-y-0.5 hover:border-[#4DA3FF]/50 hover:bg-white/[0.08] hover:shadow-[0_12px_28px_rgba(2,6,23,.18)] motion-reduce:transition-none motion-reduce:hover:transform-none sm:px-5 sm:py-8"
      aria-label={`${value}${suffix} ${label}`}
    >
      <p className="text-3xl font-black tracking-tight text-white sm:text-5xl">
        {String(count).padStart(2, "0")}
        <span>{suffix}</span>
      </p>
      <p className="mt-2 text-xs font-medium text-white/75 sm:text-base">
        {label}
      </p>
    </div>
  );
}

const createWhatsAppLink = (packageName, category) => {
  const message = `Hello IISL, I'm interested in the ${category} ${packageName}. Please share more details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

function PackageCard({ item, category }) {
  const PackageIcon = item.icon || Search;

  return (
    <article
      id={item.id}
      className={`tech-package-card relative flex h-full flex-col rounded-3xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
        item.featured
          ? "tech-package-featured border-[#0B3D91] bg-[#071b38] text-white shadow-[#071b38]/15"
          : "border-slate-200 bg-white text-slate-900 hover:border-[#0B3D91]/30"
      }`}
    >
      {item.featured && (
        <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#e3c6ff]">
          <Sparkles size={13} aria-hidden="true" />
          Popular choice
        </span>
      )}

      <div className="flex items-center gap-3">
        {item.icon ? (
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
              item.featured
                ? "bg-white/10 text-[#e3c6ff]"
                : "bg-[#0B3D91]/10 text-[#0B3D91]"
            }`}
          >
            <item.icon size={21} aria-hidden="true" />
          </span>
        ) : (
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
              item.featured
                ? "bg-white/10 text-[#e3c6ff]"
                : "bg-[#0B3D91]/10 text-[#0B3D91]"
            }`}
          >
            <Search size={21} aria-hidden="true" />
          </span>
        )}
        <p
          className={`text-sm font-semibold ${
            item.featured ? "text-[#e3c6ff]" : "text-[#0B3D91]"
          }`}
        >
          {category}
        </p>
      </div>

      <div
        className={`tech-package-visual relative mt-5 h-28 overflow-hidden rounded-2xl border ${
          item.featured
            ? "border-white/10 bg-gradient-to-br from-[#0B3D91] via-[#123f83] to-[#071b38]"
            : "border-[#0B3D91]/10 bg-gradient-to-br from-[#eef5ff] via-white to-[#f3eff8]"
        }`}
        aria-label={`${item.name} package graphic`}
      >
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(77,163,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(77,163,255,.35)_1px,transparent_1px)] [background-size:18px_18px]" />
        <div
          className={`absolute -right-8 -top-10 h-28 w-28 rounded-full border ${
            item.featured ? "border-white/15" : "border-[#0B3D91]/10"
          }`}
        />
        <div
          className={`absolute -bottom-12 right-10 h-24 w-24 rounded-full ${
            item.featured ? "bg-[#4DA3FF]/10" : "bg-[#7546aa]/10"
          }`}
        />

        <div className="relative flex h-full items-center justify-between px-4 sm:px-5">
          <div className="flex items-end gap-2">
            <span className={`h-9 w-9 rounded-xl border ${
              item.featured
                ? "border-white/15 bg-white/10"
                : "border-[#0B3D91]/10 bg-white/80"
            }`} />
            <span className={`h-14 w-9 rounded-xl border ${
              item.featured
                ? "border-white/15 bg-[#4DA3FF]/20"
                : "border-[#7546aa]/10 bg-[#7546aa]/10"
            }`} />
            <span className={`h-20 w-9 rounded-xl border ${
              item.featured
                ? "border-white/15 bg-white/15"
                : "border-[#0B3D91]/10 bg-[#0B3D91]/10"
            }`} />
          </div>
          <div
            className={`relative ml-auto flex h-16 w-16 items-center justify-center rounded-3xl border backdrop-blur-sm ${
              item.featured
                ? "border-white/15 bg-white/10 text-[#e3c6ff]"
                : "border-[#0B3D91]/10 bg-white text-[#0B3D91] shadow-md"
            }`}
          >
            <PackageIcon size={30} aria-hidden="true" />
          </div>
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight">{item.name}</h3>
      <p
        className={`mt-2 min-h-12 text-sm leading-6 ${
          item.featured ? "text-white/70" : "text-slate-600"
        }`}
      >
        {item.description}
      </p>

      <div className="mt-6 border-y border-current/10 py-5">
        <p className="text-base font-bold tracking-tight">{item.tagline}</p>
        <p
          className={`mt-1 text-xs ${
            item.featured ? "text-white/60" : "text-slate-500"
          }`}
        >
          Enquire for a tailored package
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-3">
        {item.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm leading-5">
            <Check
              size={17}
              className={`mt-0.5 shrink-0 ${
                item.featured ? "text-[#4DA3FF]" : "text-[#0B3D91]"
              }`}
              aria-hidden="true"
            />
            <span className={item.featured ? "text-white/85" : "text-slate-700"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <a
        href={createWhatsAppLink(item.name, category)}
        target="_blank"
        rel="noreferrer"
        className={`mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
          item.featured
            ? "tech-package-featured-cta bg-white text-[#082657] hover:bg-[#f4eaff] focus-visible:outline-white"
            : "bg-[#0B3D91] text-white hover:bg-[#093678] focus-visible:outline-[#0B3D91]"
        }`}
      >
        <MessageCircle size={17} aria-hidden="true" />
        Enquire on WhatsApp
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="tech-service-section-heading mx-auto mb-10 max-w-2xl text-center sm:mb-12">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#4DA3FF]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071b38] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-slate-600">{description}</p>
    </div>
  );
}

const TechService = () => {
  return (
    <div className="tech-service-page overflow-hidden bg-[#faf9fc]">
      <section className="relative isolate overflow-hidden bg-[#071b38] text-white">
        <div className="absolute -left-36 -top-36 -z-10 h-112 w-md rounded-full bg-[#7546aa]/30 blur-3xl" />
        <div className="absolute -right-40 top-12 -z-10 h-104 w-104 rounded-full bg-[#4DA3FF]/15 blur-3xl" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-size-[48px_48px] opacity-[0.08]" />

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:gap-12 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-[#ead9ff] sm:px-4 sm:text-sm">
              <Sparkles size={16} aria-hidden="true" />
              IISL Digital Agency · Client services for businesses
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl">
              A digital partner
              <span className="block text-[#4DA3FF]">for businesses ready to grow.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              IISL Digital works directly with client businesses to plan and
              deliver websites, SEO, Google and Meta campaigns, e-commerce, and
              social media services. Get a clear scope, direct team
              communication, and support shaped around your business goals.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#website-packages"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#082657] transition hover:-translate-y-0.5 hover:bg-[#f4eaff]"
              >
                Explore our services
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/919310772538?text=Hello%20IISL%2C%20I%27d%20like%20to%20discuss%20your%20digital%20services."
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Discuss your project
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <BadgeCheck size={17} className="text-[#4DA3FF]" aria-hidden="true" />
                Business-focused delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <BadgeCheck size={17} className="text-[#4DA3FF]" aria-hidden="true" />
                Clear scope & communication
              </span>
            </div>
          </div>

          <div
            className="relative mx-auto w-full max-w-md"
            role="img"
            aria-label="IISL Digital Agency services: website development, SEO, advertising, e-commerce, and social media"
          >
            <div className="grid grid-cols-2 gap-3 sm:hidden">
              <div className="col-span-2 flex items-center gap-4 rounded-3xl border border-white/20 bg-white p-4 text-[#082657] shadow-xl shadow-black/15">
                <img
                  src={iislLogo}
                  alt=""
                  width="300"
                  height="300"
                  className="h-16 w-16 shrink-0 rounded-2xl object-contain"
                />
                <div>
                  <p className="text-base font-black tracking-[0.14em]">
                    IISL DIGITAL
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                    Creative · Technology · Growth
                  </p>
                </div>
              </div>
              {agencyServiceCards.map(({ icon: Icon, title }) => (
                <div
                  key={title}
                  className="group flex min-h-16 items-center gap-2.5 rounded-2xl border border-white/15 bg-white px-3 py-3 text-[#0B3D91] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-[#4DA3FF]/60 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:transform-none"
                  aria-hidden="true"
                >
                  <Icon
                    size={20}
                    strokeWidth={2}
                    className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none"
                  />
                  <span className="text-xs font-bold leading-tight text-[#082657]">
                    {title}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative hidden aspect-square sm:block">
              <div className="absolute inset-[12%] rounded-full bg-[#4DA3FF]/10 blur-3xl" />
              <div className="tech-service-orbit absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20" />
              <div className="absolute left-1/2 top-1/2 aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

              {agencyServiceCards.map(
                ({ icon: Icon, title, position, delay }) => (
                  <div
                    key={title}
                    className={`tech-service-float group absolute z-10 flex h-[4.5rem] w-[5.5rem] flex-col items-center justify-center rounded-2xl border border-white/20 bg-white text-[#0B3D91] shadow-xl shadow-black/15 transition duration-300 hover:border-[#4DA3FF]/70 hover:shadow-[0_16px_36px_rgba(77,163,255,.28)] motion-reduce:transition-none ${position}`}
                    style={{ animationDelay: delay }}
                    aria-hidden="true"
                  >
                    <Icon
                      size={21}
                      strokeWidth={2}
                      className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none"
                    />
                    <span className="mt-1 text-[10px] font-bold leading-none text-[#082657]">
                      {title}
                    </span>
                  </div>
                ),
              )}

              <div className="absolute left-1/2 top-1/2 z-20 flex w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-3xl border border-white/20 bg-white p-3.5 shadow-2xl shadow-black/25 sm:w-44 sm:p-4">
                <img
                  src={iislLogo}
                  alt="IISL"
                  width="300"
                  height="300"
                  className="h-24 w-24 rounded-2xl object-contain sm:h-28 sm:w-28"
                />
                <span className="mt-2 text-sm font-black tracking-[0.16em] text-[#082657]">
                  IISL DIGITAL
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Creative · Technology · Growth
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="IISL Digital agency service catalogue"
        className="bg-gradient-to-r from-[#071b38] via-[#0B3D91] to-[#071b38] px-5 py-5 sm:px-8 sm:py-7"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
          {agencyStats.map((stat) => (
            <LiveAgencyStat key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="tech-service-filterbar border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <p className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-slate-500 sm:text-sm sm:normal-case sm:tracking-normal sm:text-slate-700">
            <span className="sm:hidden">Explore services</span>
            <span className="hidden sm:inline">
              Find the right service for your next step
            </span>
            </p>
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#0B3D91] sm:hidden">
              Swipe
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </div>
          <div className="tech-service-filter-scroll -mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <a
              href="#website-packages"
              className={serviceFilterLinkClass}
            >
              Website development
            </a>
            <a
              href="#seo-packages"
              className={serviceFilterLinkClass}
            >
              SEO packages
            </a>
            <a
              href="#meta-ads-packages"
              className={serviceFilterLinkClass}
            >
              Meta Ads
            </a>
            <a
              href="#google-ads-packages"
              className={serviceFilterLinkClass}
            >
              Google Ads
            </a>
            <a
              href="#ecommerce-management"
              className={serviceFilterLinkClass}
            >
              E-commerce management
            </a>
            <a
              href="#political-campaigns"
              className={serviceFilterLinkClass}
            >
              Political campaigns
            </a>
            <a
              href="#social-media-management"
              className={serviceFilterLinkClass}
            >
              Social media
            </a>
            <a
              href="#website-maintenance"
              className={serviceFilterLinkClass}
            >
              Website support
            </a>
            <a
              href="#landing-pages"
              className={serviceFilterLinkClass}
            >
              Landing pages
            </a>
            <a
              href="#brand-design"
              className={serviceFilterLinkClass}
            >
              Brand design
            </a>
            <a
              href="#content-creation"
              className={serviceFilterLinkClass}
            >
              Content creation
            </a>
            <a
              href="#analytics-tracking"
              className={serviceFilterLinkClass}
            >
              Analytics & tracking
            </a>
            <a
              href="#client-reviews"
              className={serviceFilterLinkClass}
            >
              Client reviews
            </a>
          </div>
        </div>
      </section>

      <section
        id="client-process"
        className="scroll-mt-28 border-b border-slate-200/80 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A working digital agency"
            title="From your brief to work delivered."
            description="We work with businesses as a digital services partner—not as a course provider. Start with a conversation about your goals, then agree on the scope, deliverables, and next steps with our team."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                icon: MessageCircle,
                title: "Understand your business",
                description:
                  "We discuss your audience, current challenges, goals, and the service that makes sense for you.",
              },
              {
                number: "02",
                icon: Check,
                title: "Agree on a clear scope",
                description:
                  "You get a practical recommendation with deliverables, package options, and a timeline to discuss.",
              },
              {
                number: "03",
                icon: BarChart3,
                title: "Deliver and improve",
                description:
                  "Our team works on the agreed project and shares updates, with ongoing support where included.",
              },
            ].map(({ number, icon: Icon, title, description }) => (
              <article
                key={number}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D91]/10 text-[#0B3D91]">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <span className="text-3xl font-black text-slate-200">
                    {number}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#071b38]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#071b38] p-5 text-center text-white sm:flex-row sm:p-6 sm:text-left">
            <p className="font-semibold">
              Have a business project in mind? Talk directly with our team.
            </p>
            <a
              href="https://wa.me/919310772538?text=Hello%20IISL%2C%20I%20am%20a%20business%20owner%20and%20would%20like%20to%20discuss%20a%20digital%20project."
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#4DA3FF] px-5 py-3 text-sm font-bold text-[#071b38] transition hover:bg-blue-300"
            >
              Start a conversation
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="website-packages"
        className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Web design & development"
            title="A website that works as hard as you do."
            description="Explore 10 website options—from focused landing pages and portfolios to business, institute, booking, redesign, and e-commerce websites. Each package is scoped around its purpose and includes the practical features listed below."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {websitePackages.map((item) => (
              <PackageCard
                key={item.name}
                item={item}
                category="Website package"
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="seo-packages"
        className="scroll-mt-28 border-y border-slate-200/80 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Search engine optimization"
            title="Be easier to find. Keep growing."
            description="Compare 10 SEO options for local businesses, online stores, technical improvements, content growth, and multi-location visibility. Each scope is discussed around your website and search goals."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {seoPackages.map((item) => (
              <PackageCard key={item.name} item={item} category="SEO package" />
            ))}
          </div>
        </div>
      </section>

      <section
        id="meta-ads-packages"
        className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Meta Ads packages"
            title="Engage. Convert. Grow with Meta Ads."
            description="Strategic Meta Ads packages built to reach your audience, generate leads, and grow your business."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {metaAdsPackages.map((item) => (
              <PackageCard key={item.name} item={item} category="Meta Ads package" />
            ))}
          </div>
        </div>
      </section>

      <section
        id="google-ads-packages"
        className="scroll-mt-28 border-y border-slate-200/80 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Google Ads packages"
            title="Reach the right customers. Grow with Google Ads."
            description="Flexible Google Ads packages designed to generate leads, improve campaign performance, and scale your business."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {googleAdsPackages.map((item) => (
              <PackageCard key={item.name} item={item} category="Google Ads package" />
            ))}
          </div>
        </div>
      </section>

      <section
        id="additional-services"
        className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="More ways to grow"
            title="Expert support for every stage of your business."
            description="Get focused e-commerce, political campaign, or social media management. Each engagement is scoped around your goals and channels."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {additionalServicePackages.map((item) => (
              <PackageCard
                key={item.id}
                item={item}
                category="Management service"
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="client-reviews"
        className="scroll-mt-28 border-y border-slate-200/80 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Client reviews"
            title="Businesses that trust IISL Digital."
            description="A selection of client projects delivered across technology, matrimony, manufacturing and charitable services."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {clientReviews.map((client) => (
              <article
                key={client.name}
                className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#0B3D91]/30 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D91]/10 text-[#0B3D91]">
                    <Globe2 size={23} aria-hidden="true" />
                  </span>
                  <BadgeCheck
                    size={22}
                    className="text-[#0B3D91]"
                    aria-label="Client project"
                  />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B3D91]">
                  {client.type}
                </p>
                <h3 className="mt-2 text-xl font-extrabold leading-snug text-[#071b38]">
                  {client.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {client.description}
                </p>
                <a
                  href={client.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#0B3D91]/20 bg-white px-4 py-2.5 text-sm font-bold text-[#0B3D91] transition group-hover:border-[#0B3D91]/40 group-hover:bg-[#0B3D91] group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D91]"
                >
                  Visit website
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-8">
        <div className="tech-service-custom-cta mx-auto flex max-w-5xl flex-col gap-7 rounded-4xl bg-[#f0e9f7] p-6 sm:p-9 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
              Have a different scope in mind?
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#071b38] sm:text-3xl">
              Let’s find the right fit for your business.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Tell us what you’re building. We’ll help you discuss the package,
              timeline, and any requirements specific to your project.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <a
              href="https://wa.me/919310772538?text=Hello%20IISL%2C%20I%27d%20like%20to%20discuss%20a%20custom%20digital%20services%20package."
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0B3D91] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#093678]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp us
            </a>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="tech-service-call-action inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#0B3D91]/20 bg-white px-5 py-3 text-sm font-bold text-[#093678] transition hover:border-[#0B3D91]/50"
            >
              <Phone size={17} aria-hidden="true" />
              Call 93107 72538
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TechService;
