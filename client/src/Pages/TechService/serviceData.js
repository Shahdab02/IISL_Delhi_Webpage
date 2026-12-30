const image = (photoId, width = 1000) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;

const industryImageSources = [
  { keywords: ["education", "training"], photoId: "photo-1509062522246-3755977927d7" },
  { keywords: ["healthcare"], photoId: "photo-1538108149393-fbbd81895907" },
  { keywords: ["real estate"], photoId: "photo-1560518883-ce09059eeffa" },
  { keywords: ["e-commerce", "ecommerce"], photoId: "photo-1556742049-0cfed4f6a45d" },
  { keywords: ["footwear"], photoId: "photo-1542291026-7eec264c27ff" },
  { keywords: ["beauty"], photoId: "photo-1596462502278-27bfdc403348" },
  { keywords: ["fashion", "lifestyle"], photoId: "photo-1483985988355-763728e1935b" },
  { keywords: ["local business"], photoId: "photo-1497366811353-6870744d04b2" },
  { keywords: ["wholesale"], photoId: "photo-1441986300917-64674bd600d8" },
  { keywords: ["retail"], photoId: "photo-1441986300917-64674bd600d8" },
  { keywords: ["manufacturing", "b2b"], photoId: "photo-1567789884554-0b844b597180" },
  { keywords: ["restaurant", "food"], photoId: "photo-1414235077428-338989a2e8c0" },
  { keywords: ["hospitality", "tourism"], photoId: "photo-1566073771259-6a8506099945" },
  { keywords: ["ngo", "charitable", "civic", "community"], photoId: "photo-1531206715517-5c0ba140b2b8" },
  { keywords: ["public", "campaign", "non-partisan"], photoId: "photo-1529107386315-e1a2ed48a620" },
  { keywords: ["professional services"], photoId: "photo-1497366754035-f200968a6e72" },
  { keywords: ["startup", "technology", "creators"], photoId: "photo-1519389950473-47ba0277781c" },
  { keywords: ["electronics"], photoId: "photo-1518770660439-4636190af475" },
  { keywords: ["home & living"], photoId: "photo-1497366811353-6870744d04b2" },
  { keywords: ["consumer products"], photoId: "photo-1523275335684-37898b6baf30" },
  { keywords: ["automotive"], photoId: "photo-1492144534655-ae79c964c9d7" },
  { keywords: ["events"], photoId: "photo-1492684223066-81342ee5ff30" },
  { keywords: ["technology"], photoId: "photo-1518770660439-4636190af475" },
];

export const getIndustryImage = (industry) => {
  const normalizedIndustry = industry.toLowerCase();
  const match = industryImageSources.find(({ keywords }) =>
    keywords.some((keyword) => normalizedIndustry.includes(keyword)),
  );

  return image(match?.photoId ?? "photo-1497366754035-f200968a6e72", 800);
};

export const serviceCategories = [
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Web Development",
    category: "Design & Technology",
    tagline: "Websites designed to turn visitors into customers.",
    description:
      "We design and develop responsive, professional websites that help businesses build credibility, showcase their services and generate enquiries.",
    icon: "Code2",
    image: image("photo-1460925895917-afdab827c52f"),
    heroImage: image("photo-1498050108023-c5249f4df085", 1600),
    features: [
      "Custom UI/UX design",
      "Mobile-responsive development",
      "SEO-friendly structure",
      "Fast-loading pages",
      "WhatsApp and enquiry integration",
      "Website deployment and support",
    ],
    types: [
      {
        name: "Business Website",
        description:
          "A professional online presence for companies and service providers.",
        image: image("photo-1486406146926-c627a92ad1ab"),
        features: [
          "Business profile",
          "Service pages",
          "Contact forms",
          "Testimonials",
        ],
      },
      {
        name: "E-commerce Website",
        description:
          "An online store to display products, accept orders and manage sales.",
        image: image("photo-1556742049-0cfed4f6a45d"),
        features: [
          "Product catalogue",
          "Shopping cart",
          "Payment integration",
          "Order management",
        ],
      },
      {
        name: "Landing Page",
        description:
          "A focused page designed for a campaign, offer or lead-generation activity.",
        image: image("photo-1467232004584-a241de8bcf5d"),
        features: [
          "Campaign design",
          "Lead form",
          "WhatsApp CTA",
          "Conversion tracking",
        ],
      },
      {
        name: "Portfolio Website",
        description:
          "Showcase projects, experience, skills and achievements professionally.",
        image: image("photo-1461749280684-dccba630e2f6"),
        features: [
          "Project gallery",
          "About section",
          "Skills showcase",
          "Contact links",
        ],
      },
      {
        name: "Education & Institute Website",
        description:
          "Websites for schools, colleges, coaching centres and training institutes.",
        image: image("photo-1509062522246-3755977927d7"),
        features: [
          "Course pages",
          "Admission enquiries",
          "Faculty profiles",
          "Student gallery",
        ],
      },
      {
        name: "Local Business Website",
        description:
          "Help nearby customers discover your business and contact you easily.",
        image: image("photo-1441986300917-64674bd600d8"),
        features: [
          "Business information",
          "Service listings",
          "Location integration",
          "Direct contact",
        ],
      },
      {
        name: "Appointment Booking Website",
        description:
          "Allow customers to request appointments and explore your services online.",
        image: image("photo-1556761175-b413da4baf72"),
        features: [
          "Appointment requests",
          "Service listings",
          "Contact integration",
          "Booking workflow",
        ],
      },
      {
        name: "Corporate Website",
        description:
          "A structured digital presence for established companies and organizations.",
        image: image("photo-1497366754035-f200968a6e72"),
        features: [
          "Company profile",
          "Department pages",
          "Corporate services",
          "Business enquiries",
        ],
      },
      {
        name: "Custom Web Application",
        description:
          "Custom web-based systems designed around specific business workflows.",
        image: image("photo-1551288049-bebda4e38f71"),
        features: [
          "Custom dashboards",
          "User management",
          "Database integration",
          "API development",
        ],
      },
      {
        name: "Website Redesign",
        description:
          "Modernize an existing website with an improved layout and user experience.",
        image: image("photo-1519389950473-47ba0277781c"),
        features: [
          "UI/UX improvements",
          "Responsive redesign",
          "Content restructuring",
          "Performance improvements",
        ],
      },
    ],
    industries: [
      "Education & Training",
      "Healthcare & Clinics",
      "Retail & E-commerce",
      "Manufacturing & B2B",
      "Real Estate",
      "Hospitality & Tourism",
      "NGOs & Charitable Trusts",
      "Professional Services",
      "Startups & Technology",
      "Fashion & Lifestyle",
      "Local Businesses",
    ],
  },

  {
    id: "seo",
    slug: "seo",
    title: "Search Engine Optimization",
    shortTitle: "SEO Services",
    category: "Digital Marketing",
    tagline: "Improve your visibility where customers search.",
    description:
      "Our SEO services help businesses improve their search presence through technical improvements, useful content, keyword strategy and local optimization.",
    icon: "Search",
    image: image("photo-1432888622747-4eb9a8efeb07"),
    heroImage: image("photo-1460925895917-afdab827c52f", 1600),
    features: [
      "Keyword research",
      "On-page SEO",
      "Technical SEO",
      "Local SEO",
      "Content optimization",
      "Performance reporting",
    ],
    types: [
      {
        name: "Local SEO",
        description:
          "Improve visibility for location-based searches and nearby customers.",
        image: image("photo-1519501025264-65ba15a82390"),
        features: [
          "Local keywords",
          "Google Business Profile",
          "Location pages",
          "Citation review",
        ],
      },
      {
        name: "Technical SEO",
        description:
          "Identify technical issues that affect crawling, indexing and usability.",
        image: image("photo-1454165804606-c3d57bc86b40"),
        features: [
          "Technical audit",
          "Indexation review",
          "Page speed",
          "Structured data",
        ],
      },
      {
        name: "E-commerce SEO",
        description: "Improve organic discovery of product and category pages.",
        image: image("photo-1556742049-0cfed4f6a45d"),
        features: [
          "Product keywords",
          "Category optimization",
          "Internal linking",
          "Metadata",
        ],
      },
      {
        name: "Content SEO",
        description:
          "Create and optimize search-focused content for your audience.",
        image: image("photo-1455390582262-044cdead277a"),
        features: [
          "Content strategy",
          "Blog optimization",
          "Search intent",
          "Content calendar",
        ],
      },
      {
        name: "Multi-location SEO",
        description:
          "Build consistent search visibility across multiple business locations.",
        image: image("photo-1497366811353-6870744d04b2"),
        features: [
          "Location keywords",
          "Location pages",
          "Listing consistency",
          "Local reporting",
        ],
      },
      {
        name: "SEO Audit",
        description:
          "Understand your website's search performance and improvement priorities.",
        image: image("photo-1551288049-bebda4e38f71"),
        features: [
          "Website audit",
          "Competitor review",
          "Content assessment",
          "Action plan",
        ],
      },
    ],
    industries: [
      "Education",
      "Healthcare",
      "Real Estate",
      "Retail",
      "Manufacturing",
      "Hospitality",
      "Professional Services",
      "E-commerce",
      "Local Businesses",
    ],
  },

  {
    id: "google-ads",
    slug: "google-ads",
    title: "Google Ads Management",
    shortTitle: "Google Ads",
    category: "Paid Advertising",
    tagline: "Reach people actively searching for your services.",
    description:
      "We plan, launch and optimize Google advertising campaigns with audience research, relevant ad messaging and performance tracking.",
    icon: "Megaphone",
    image: image("photo-1557838923-2985c318be48"),
    heroImage: image("photo-1460925895917-afdab827c52f", 1600),
    features: [
      "Campaign planning",
      "Keyword research",
      "Ad copywriting",
      "Audience targeting",
      "Conversion tracking",
      "Campaign optimization",
    ],
    types: [
      {
        name: "Google Search Ads",
        description:
          "Reach users searching for relevant products and services.",
        image: image("photo-1497366754035-f200968a6e72"),
        features: [
          "Search campaigns",
          "Keyword targeting",
          "Ad copy",
          "Lead tracking",
        ],
      },
      {
        name: "Display Advertising",
        description:
          "Build awareness through visual advertisements across relevant placements.",
        image: image("photo-1542744173-8e7e53415bb0"),
        features: [
          "Display creatives",
          "Audience targeting",
          "Placement strategy",
          "Reporting",
        ],
      },
      {
        name: "Remarketing Campaigns",
        description:
          "Reconnect with eligible audiences who previously interacted with your business.",
        image: image("photo-1552664730-d307ca884978"),
        features: [
          "Audience setup",
          "Remarketing strategy",
          "Creative variations",
          "Performance review",
        ],
      },
      {
        name: "Lead Generation Ads",
        description:
          "Create campaigns focused on qualified enquiries and potential customers.",
        image: image("photo-1553877522-43269d4ea984"),
        features: [
          "Lead-focused campaigns",
          "Landing page guidance",
          "Conversion setup",
          "Lead analysis",
        ],
      },
    ],
    industries: [
      "Education",
      "Healthcare",
      "Real Estate",
      "Retail",
      "Professional Services",
      "Hospitality",
      "Automotive",
      "Local Businesses",
    ],
  },

  {
    id: "meta-ads",
    slug: "meta-ads",
    title: "Meta Ads Management",
    shortTitle: "Meta Ads",
    category: "Paid Advertising",
    tagline: "Turn attention into meaningful business enquiries.",
    description:
      "We manage Facebook and Instagram advertising campaigns with creative planning, audience targeting, testing and performance analysis.",
    icon: "Target",
    image: image("photo-1611926653458-09294b3142bf"),
    heroImage: image("photo-1557838923-2985c318be48", 1600),
    features: [
      "Campaign setup",
      "Audience research",
      "Ad creative planning",
      "Facebook and Instagram ads",
      "A/B testing",
      "Performance reporting",
    ],
    types: [
      {
        name: "Lead Generation Campaigns",
        description: "Generate enquiries from relevant audiences.",
        image: image("photo-1553877522-43269d4ea984"),
        features: [
          "Lead forms",
          "Audience research",
          "Lead analysis",
          "Campaign optimization",
        ],
      },
      {
        name: "Brand Awareness Campaigns",
        description: "Introduce your business to relevant audiences.",
        image: image("photo-1542744173-8e7e53415bb0"),
        features: [
          "Reach campaigns",
          "Brand creatives",
          "Audience selection",
          "Reach reporting",
        ],
      },
      {
        name: "Instagram Advertising",
        description:
          "Promote your brand through Instagram placements and creative formats.",
        image: image("photo-1611162616475-46b635cb6868"),
        features: ["Feed ads", "Story ads", "Reel ads", "Creative testing"],
      },
      {
        name: "Retargeting Campaigns",
        description:
          "Reconnect with eligible users who have previously engaged with your brand.",
        image: image("photo-1552664730-d307ca884978"),
        features: [
          "Audience setup",
          "Retargeting strategy",
          "Creative variations",
          "Conversion analysis",
        ],
      },
    ],
    industries: [
      "Retail & Fashion",
      "Education",
      "Real Estate",
      "Healthcare",
      "Restaurants",
      "Events",
      "E-commerce",
      "Local Businesses",
    ],
  },

  {
    id: "ecommerce-management",
    slug: "ecommerce-management",
    title: "E-commerce Management",
    shortTitle: "E-commerce",
    category: "Online Business",
    tagline: "Manage your online store with confidence.",
    description:
      "We support online stores with product catalogue management, storefront updates, order workflows and merchandising coordination.",
    icon: "ShoppingBag",
    image: image("photo-1556742049-0cfed4f6a45d"),
    heroImage: image("photo-1556742049-0cfed4f6a45d", 1600),
    features: [
      "Product catalogue management",
      "Product listing updates",
      "Storefront improvements",
      "Promotional coordination",
      "Order workflow support",
      "Store performance review",
    ],
    types: [
      {
        name: "Product Listing Management",
        description:
          "Organize and update product information across your online store.",
        image: image("photo-1542291026-7eec264c27ff"),
        features: [
          "Product titles",
          "Descriptions",
          "Product images",
          "Category organization",
        ],
      },
      {
        name: "Storefront Management",
        description:
          "Keep your online storefront organized and visually consistent.",
        image: image("photo-1523275335684-37898b6baf30"),
        features: [
          "Homepage updates",
          "Banner management",
          "Category layout",
          "Content updates",
        ],
      },
      {
        name: "Order Workflow Coordination",
        description:
          "Support the organization of order and customer service workflows.",
        image: image("photo-1586528116311-ad8dd3c8310d"),
        features: [
          "Order status workflow",
          "Customer communication",
          "Returns coordination",
          "Process review",
        ],
      },
    ],
    industries: [
      "Fashion",
      "Footwear",
      "Electronics",
      "Beauty & Lifestyle",
      "Home & Living",
      "Consumer Products",
      "Wholesale & Retail",
    ],
  },

  {
    id: "social-media",
    slug: "social-media",
    title: "Social Media Management",
    shortTitle: "Social Media",
    category: "Brand & Communication",
    tagline: "Build a consistent and recognizable social presence.",
    description:
      "We help businesses plan, create and manage social media content to communicate their brand and engage with their audience.",
    icon: "Camera",
    image: image("photo-1611162616305-c69b3fa7fbe0"),
    heroImage: image("photo-1611162616475-46b635cb6868", 1600),
    features: [
      "Social media strategy",
      "Monthly content calendar",
      "Post and creative design",
      "Reel and short-video planning",
      "Caption writing",
      "Performance reporting",
    ],
    types: [
      {
        name: "Instagram Management",
        description:
          "Manage a consistent Instagram presence through planned content.",
        image: image("photo-1611162616475-46b635cb6868"),
        features: ["Content planning", "Reels", "Stories", "Insights"],
      },
      {
        name: "Facebook Management",
        description:
          "Maintain your business page with relevant updates and communication.",
        image: image("photo-1611262588024-d12430b98920"),
        features: [
          "Page updates",
          "Post scheduling",
          "Creative design",
          "Engagement review",
        ],
      },
      {
        name: "LinkedIn Management",
        description:
          "Build professional visibility and communicate business expertise.",
        image: image("photo-1611944212129-29977ae1398c"),
        features: [
          "Business posts",
          "Thought leadership",
          "Company updates",
          "Content planning",
        ],
      },
      {
        name: "YouTube Channel Support",
        description:
          "Organize and improve your brand's video publishing presence.",
        image: image("photo-1492619375914-88005aa9e8fb"),
        features: [
          "Video titles",
          "Descriptions",
          "Thumbnail guidance",
          "Publishing plan",
        ],
      },
    ],
    industries: [
      "Education",
      "Healthcare",
      "Retail",
      "Real Estate",
      "Hospitality",
      "NGOs",
      "Professional Services",
      "Creators & Startups",
    ],
  },

  {
    id: "branding-design",
    slug: "branding-design",
    title: "Branding & Graphic Design",
    shortTitle: "Branding & Design",
    category: "Creative Services",
    tagline: "Give your business a visual identity people remember.",
    description:
      "We create consistent brand visuals and marketing creatives that help businesses communicate professionally across digital channels.",
    icon: "Palette",
    image: image("photo-1542744173-8e7e53415bb0"),
    heroImage: image("photo-1497366754035-f200968a6e72", 1600),
    features: [
      "Brand identity direction",
      "Logo design",
      "Brand colour and typography",
      "Social media creatives",
      "Marketing materials",
      "Digital asset design",
    ],
    types: [
      {
        name: "Logo & Brand Identity",
        description: "Build a recognizable visual identity for your business.",
        image: image("photo-1634942536790-2536e7c7e9c7"),
        features: [
          "Logo concepts",
          "Colour palette",
          "Typography",
          "Brand guidelines",
        ],
      },
      {
        name: "Social Media Creatives",
        description:
          "Design branded posts and campaign creatives for digital platforms.",
        image: image("photo-1558655146-d09347e92766"),
        features: [
          "Post design",
          "Carousel design",
          "Story creatives",
          "Campaign artwork",
        ],
      },
      {
        name: "Business Marketing Materials",
        description:
          "Create visual materials for professional business communication.",
        image: image("photo-1544816155-12df9643f363"),
        features: [
          "Brochures",
          "Business cards",
          "Company profiles",
          "Presentations",
        ],
      },
    ],
    industries: [
      "Startups",
      "Retail",
      "Education",
      "Healthcare",
      "Real Estate",
      "Manufacturing",
      "Professional Services",
    ],
  },

  {
    id: "content-creation",
    slug: "content-creation",
    title: "Content Creation",
    shortTitle: "Content Creation",
    category: "Creative Services",
    tagline: "Make your business message clear, engaging and memorable.",
    description:
      "We plan and create digital content including short videos, social media posts, blogs and website copy aligned with your brand.",
    icon: "PenLine",
    image: image("photo-1492619375914-88005aa9e8fb"),
    heroImage: image("photo-1492724441997-5dc865305da7", 1600),
    features: [
      "Content planning",
      "Social media post design",
      "Short-form video concepts",
      "Blog writing",
      "Website copywriting",
      "Publishing coordination",
    ],
    types: [
      {
        name: "Reels & Short Videos",
        description: "Create short-form video concepts for digital platforms.",
        image: image("photo-1492619375914-88005aa9e8fb"),
        features: [
          "Video concepts",
          "Scripts",
          "Editing coordination",
          "Captions",
        ],
      },
      {
        name: "Social Media Posts",
        description:
          "Create informative and promotional content for social channels.",
        image: image("photo-1558655146-d09347e92766"),
        features: [
          "Post creatives",
          "Captions",
          "Carousel content",
          "Content calendar",
        ],
      },
      {
        name: "Blog & Website Content",
        description: "Develop useful written content for websites and blogs.",
        image: image("photo-1455390582262-044cdead277a"),
        features: [
          "Blog articles",
          "Website copy",
          "SEO content briefs",
          "Editing",
        ],
      },
    ],
    industries: [
      "Education",
      "Healthcare",
      "Retail",
      "NGOs",
      "Real Estate",
      "Technology",
      "Professional Services",
    ],
  },

  {
    id: "website-maintenance",
    slug: "website-maintenance",
    title: "Website Maintenance & Support",
    shortTitle: "Website Support",
    category: "Technology Services",
    tagline: "Keep your website updated, secure and reliable.",
    description:
      "We provide ongoing website support, content updates, routine checks and practical maintenance coordination.",
    icon: "Settings",
    image: image("photo-1519389950473-47ba0277781c"),
    heroImage: image("photo-1498050108023-c5249f4df085", 1600),
    features: [
      "Website content updates",
      "Routine health checks",
      "Form testing",
      "Backup planning",
      "Platform update coordination",
      "Technical support",
    ],
    types: [
      {
        name: "Content & Page Updates",
        description:
          "Keep website pages, images and business information current.",
        image: image("photo-1460925895917-afdab827c52f"),
        features: [
          "Text updates",
          "Image replacement",
          "New sections",
          "Page revisions",
        ],
      },
      {
        name: "Website Health Checks",
        description:
          "Review important website functions and identify maintenance needs.",
        image: image("photo-1551288049-bebda4e38f71"),
        features: [
          "Form testing",
          "Link checks",
          "Mobile review",
          "Performance review",
        ],
      },
      {
        name: "Technical Support",
        description:
          "Get assistance with routine website issues and maintenance tasks.",
        image: image("photo-1518770660439-4636190af475"),
        features: [
          "Bug investigation",
          "Update coordination",
          "Backup planning",
          "Issue reporting",
        ],
      },
    ],
    industries: [
      "Education",
      "Healthcare",
      "E-commerce",
      "Manufacturing",
      "NGOs",
      "Professional Services",
      "Local Businesses",
    ],
  },

  {
    id: "analytics-tracking",
    slug: "analytics-tracking",
    title: "Analytics & Conversion Tracking",
    shortTitle: "Analytics",
    category: "Data & Performance",
    tagline: "Understand your digital performance with meaningful data.",
    description:
      "We help businesses measure website activity, campaign performance and enquiry actions through practical analytics and tracking setups.",
    icon: "BarChart3",
    image: image("photo-1551288049-bebda4e38f71"),
    heroImage: image("photo-1460925895917-afdab827c52f", 1600),
    features: [
      "Google Analytics setup",
      "Google Tag Manager coordination",
      "Key event tracking",
      "Campaign UTM planning",
      "Conversion measurement",
      "Performance insights",
    ],
    types: [
      {
        name: "Website Analytics",
        description: "Understand website traffic and visitor behaviour.",
        image: image("photo-1551288049-bebda4e38f71"),
        features: [
          "Analytics setup",
          "Traffic reports",
          "Page insights",
          "Event measurement",
        ],
      },
      {
        name: "Conversion Tracking",
        description:
          "Measure important actions such as calls, forms and enquiries.",
        image: image("photo-1460925895917-afdab827c52f"),
        features: [
          "Form tracking",
          "Call actions",
          "WhatsApp clicks",
          "Conversion reports",
        ],
      },
      {
        name: "Campaign Tracking",
        description:
          "Organize campaign measurement and understand traffic sources.",
        image: image("photo-1552664730-d307ca884978"),
        features: [
          "UTM planning",
          "Traffic sources",
          "Campaign reports",
          "Performance insights",
        ],
      },
    ],
    industries: [
      "E-commerce",
      "Education",
      "Healthcare",
      "Real Estate",
      "Professional Services",
      "Retail",
      "Technology",
    ],
  },

  {
    id: "political-campaigns",
    slug: "political-campaigns",
    title: "Political Campaign Management",
    shortTitle: "Political Campaigns",
    category: "Campaign Services",
    tagline: "Coordinate clear and consistent digital communication.",
    description:
      "We support public-facing campaign communication through digital content planning, creative coordination and campaign performance monitoring, subject to applicable laws and platform policies.",
    icon: "Landmark",
    image: image("photo-1529107386315-e1a2ed48a620"),
    heroImage: image("photo-1529107386315-e1a2ed48a620", 1600),
    features: [
      "Campaign communication planning",
      "Public content calendar",
      "Creative and copy coordination",
      "Campaign monitoring",
      "Compliance-conscious publishing",
      "Performance reporting",
    ],
    types: [
      {
        name: "Digital Campaign Communication",
        description:
          "Coordinate consistent public information across digital channels.",
        image: image("photo-1552664730-d307ca884978"),
        features: [
          "Communication plan",
          "Content calendar",
          "Creative coordination",
          "Publishing",
        ],
      },
      {
        name: "Campaign Creative Production",
        description:
          "Create informational and public-facing campaign materials.",
        image: image("photo-1542744173-8e7e53415bb0"),
        features: [
          "Graphic creatives",
          "Video concepts",
          "Public announcements",
          "Campaign assets",
        ],
      },
      {
        name: "Campaign Performance Reporting",
        description:
          "Review public campaign content performance and digital activity.",
        image: image("photo-1551288049-bebda4e38f71"),
        features: [
          "Content insights",
          "Engagement reports",
          "Performance review",
          "Recommendations",
        ],
      },
    ],
    industries: [
      "Public Information Campaigns",
      "Civic Organizations",
      "Community Initiatives",
      "Public Awareness Programs",
      "Non-partisan Campaign Communication",
    ],
    industryDescriptions: {
      "Public Information Campaigns":
        "Share timely, accurate updates through well-planned digital content and clear calls to action.",
      "Civic Organizations":
        "Present initiatives, events and community resources consistently across your digital channels.",
      "Community Initiatives":
        "Build awareness and encourage local participation with accessible, audience-focused communication.",
      "Public Awareness Programs":
        "Turn important public-interest topics into clear, engaging content across digital platforms.",
      "Non-partisan Campaign Communication":
        "Coordinate factual, policy-conscious messaging that informs audiences without partisan persuasion.",
    },
    industryImages: {
      "Public Information Campaigns": image("photo-1529107386315-e1a2ed48a620"),
      "Civic Organizations": image("photo-1531206715517-5c0ba140b2b8"),
      "Community Initiatives": image("photo-1552664730-d307ca884978"),
      "Public Awareness Programs": image("photo-1576091160399-112ba8d25d1d"),
      "Non-partisan Campaign Communication": image(
        "photo-1542744173-8e7e53415bb0",
      ),
    },
  },

  {
    id: "lead-generation",
    slug: "lead-generation",
    title: "Landing Pages & Lead Generation",
    shortTitle: "Lead Generation",
    category: "Business Growth",
    tagline: "Create focused digital experiences that encourage enquiries.",
    description:
      "We design campaign landing pages and enquiry journeys that make it easier for potential customers to understand your offer and contact your business.",
    icon: "Target",
    image: image("photo-1553877522-43269d4ea984"),
    heroImage: image("photo-1460925895917-afdab827c52f", 1600),
    features: [
      "Landing page design",
      "Lead enquiry forms",
      "WhatsApp integration",
      "Click-to-call actions",
      "Campaign tracking options",
      "Conversion recommendations",
    ],
    types: [
      {
        name: "Lead Capture Landing Page",
        description: "A focused page built around a single enquiry action.",
        image: image("photo-1467232004584-a241de8bcf5d"),
        features: [
          "Lead form",
          "Offer section",
          "Trust signals",
          "CTA placement",
        ],
      },
      {
        name: "Product Campaign Page",
        description:
          "Present a product or offer through a dedicated campaign page.",
        image: image("photo-1542291026-7eec264c27ff"),
        features: [
          "Product highlights",
          "Visual gallery",
          "Enquiry CTA",
          "Campaign tracking",
        ],
      },
      {
        name: "Service Enquiry Page",
        description:
          "Explain a business service and make it easy for customers to get in touch.",
        image: image("photo-1556761175-b413da4baf72"),
        features: [
          "Service details",
          "Enquiry form",
          "WhatsApp CTA",
          "Contact information",
        ],
      },
    ],
    industries: [
      "Education",
      "Healthcare",
      "Real Estate",
      "Professional Services",
      "Retail",
      "Events",
      "Local Businesses",
    ],
  },
];

export const getServiceBySlug = (slug) =>
  serviceCategories.find((service) => service.slug === slug);

export const allIndustries = [
  {
    name: "Education & Training",
    image: image("photo-1509062522246-3755977927d7"),
    description:
      "Schools, colleges, coaching centres and skill development institutes.",
  },
  {
    name: "Healthcare & Clinics",
    image: image("photo-1538108149393-fbbd81895907"),
    description:
      "Clinics, hospitals, healthcare professionals and wellness businesses.",
  },
  {
    name: "Retail & E-commerce",
    image: image("photo-1441986300917-64674bd600d8"),
    description:
      "Retail stores, online shops, fashion brands and product businesses.",
  },
  {
    name: "Manufacturing & B2B",
    image: image("photo-1567789884554-0b844b597180"),
    description:
      "Manufacturers, suppliers, distributors and industrial businesses.",
  },
  {
    name: "Real Estate",
    image: image("photo-1560518883-ce09059eeffa"),
    description:
      "Property consultants, builders, developers and real estate agencies.",
  },
  {
    name: "Hospitality & Tourism",
    image: image("photo-1566073771259-6a8506099945"),
    description:
      "Hotels, travel companies, restaurants and hospitality brands.",
  },
  {
    name: "NGOs & Charitable Trusts",
    image: image("photo-1531206715517-5c0ba140b2b8"),
    description:
      "Non-profit organizations, charitable trusts and community initiatives.",
  },
  {
    name: "Professional Services",
    image: image("photo-1497366811353-6870744d04b2"),
    description:
      "Consultants, agencies, legal firms and independent professionals.",
  },
  {
    name: "Startups & Technology",
    image: image("photo-1519389950473-47ba0277781c"),
    description: "Technology companies, SaaS products and growing startups.",
  },
  {
    name: "Fashion & Lifestyle",
    image: image("photo-1483985988355-763728e1935b"),
    description: "Fashion labels, footwear, beauty and lifestyle brands.",
  },
  {
    name: "Automotive",
    image: image("photo-1492144534655-ae79c964c9d7"),
    description:
      "Automobile dealers, service centres and automotive businesses.",
  },
  {
    name: "Events & Entertainment",
    image: image("photo-1492684223066-81342ee5ff30"),
    description:
      "Event organizers, entertainment brands and creative professionals.",
  },
];

export const enquiryPricing = {
  label: "Custom Quote",
  description:
    "Every project is different. Contact our team for a proposal based on your requirements, deliverables and timeline.",
  buttonText: "Get a Custom Quote",
};
