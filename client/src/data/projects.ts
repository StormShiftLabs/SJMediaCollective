export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  gallery?: string[];
  videoUrl?: string;
  description: string;
  technologies: string[];
  challenge: string;
  solution: string;
  results: string[];
  timeline: string;
  testimonial: {
    quote: string;
    author: string;
  };
}

export const projects: Project[] = [
  // SJ Media Collective Photography Projects (now using local assets)
  {
    id: 1,
    title: "Jain Family Winter Portraits",
    category: "photography",
    image: "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-02.jpg",
    gallery: [
      "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-02.jpg",
      "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-1.jpg",
      "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-10.jpg",
      "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-11.jpg",
      "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-5-3.jpg",
      "/assets/portfolio_web/The Jain Family/JainFamilyPortrait-8.jpg",
      "/assets/portfolio_web/The Jain Family/Mr.Jain'sBusinessPortraits-06.jpg",
      "/assets/portfolio_web/The Jain Family/Mr.Jain'sBusinessPortraits-10.jpg"
    ],
    description: "Beautiful winter family portrait session capturing precious family moments in a cozy, warm setting",
    technologies: ["Portrait Photography", "Natural Lighting", "Family Sessions"],
    challenge: "Family wanted to capture their children's growth and create lasting memories for the winter season",
    solution: "Professional portrait session with natural lighting and warm, inviting atmosphere",
    results: [
      "100% client satisfaction",
      "Family chose 15+ photos for printing",
      "Referral to 3 other families"
    ],
    timeline: "2 hours",
    testimonial: {
      quote: "Shandel and Justin captured our family perfectly. The photos are absolutely beautiful and we'll treasure them forever!",
      author: "The Jain Family"
    }
  },
  {
    id: 2,
    title: "Wehrung Family Fall Portraits",
    category: "photography",
    image: "/assets/portfolio_web/The Wehrung Family/WehrungFamilyPortrait.jpg",
    gallery: [
      "/assets/portfolio_web/The Wehrung Family/WehrungFamilyPortrait.jpg",
      "/assets/portfolio_web/The Wehrung Family/WehrungFamilyPhotoOnBlanket.jpg",
      "/assets/portfolio_web/The Wehrung Family/WehrungFamilyPhotoOnBlanket2.jpg",
      "/assets/portfolio_web/The Wehrung Family/FamilyLeafThrowingPhoto-1.jpg",
      "/assets/portfolio_web/The Wehrung Family/JacksonandCharleston.jpg",
      "/assets/portfolio_web/The Wehrung Family/TylerandJackson.jpg"
    ],
    description: "Autumn family photography session with vibrant fall colors and natural outdoor setting",
    technologies: ["Outdoor Photography", "Fall Colors", "Family Portraits"],
    challenge: "Family wanted to capture the beauty of fall season with their children in natural outdoor setting",
    solution: "Outdoor portrait session utilizing golden hour lighting and autumn foliage as backdrop",
    results: [
      "Featured in local photography showcase",
      "Family used photos for holiday cards",
      "5-star Google review"
    ],
    timeline: "1.5 hours",
    testimonial: {
      quote: "So happy to have found Shandel and Justin for our family photos this Fall! They were so approachable and easy to work with throughout the whole process and most importantly, we loved the photos!",
      author: "Barbara Wehrung"
    }
  },
  {
    id: 3,
    title: "Bohn Family Fall Portraits",
    category: "photography",
    image: "/assets/portfolio_web/The Bohn Family/LandscapeFamilyPortraitStandingOnTheBridge.jpg",
    gallery: [
      "/assets/portfolio_web/The Bohn Family/LandscapeFamilyPortraitStandingOnTheBridge.jpg",
      "/assets/portfolio_web/The Bohn Family/FamilyPortraitStandingOnTheBridge.jpg",
      "/assets/portfolio_web/The Bohn Family/BohnFamilyLayingontheBlanket.jpg",
      "/assets/portfolio_web/The Bohn Family/BohnFamilyLayingontheBlanket2.jpg",
      "/assets/portfolio_web/The Bohn Family/BohnFamilyLayingontheBlanket3.jpg",
      "/assets/portfolio_web/The Bohn Family/BohnFamilyLayingontheBlanket4.jpg",
      "/assets/portfolio_web/The Bohn Family/BohnFamilyLayingontheBlanket5.jpg"
    ],
    description: "Autumn family photography session capturing precious moments with natural outdoor lighting and fall foliage",
    technologies: ["Family Photography", "Natural Lighting", "Outdoor Sessions"],
    challenge: "Family wanted professional photos to document their children's growth and create lasting memories",
    solution: "Outdoor portrait session with natural lighting and comfortable, relaxed atmosphere",
    results: [
      "Family chose 20+ photos for printing",
      "Used photos for holiday cards",
      "Referral to 2 other families"
    ],
    timeline: "2 hours",
    testimonial: {
      quote: "We absolutely love our family photos! Shandel and Justin made the whole experience fun and comfortable. The photos are beautiful and we'll treasure them forever.",
      author: "The Bohn Family"
    }
  },
  {
    id: 4,
    title: "Eva Barnes Business Portraits",
    category: "photography",
    image: "/assets/portfolio_web/Eva Barnes Nail Tech/EvaHoldingBrushPortrait.jpg",
    gallery: [
      "/assets/portfolio_web/Eva Barnes Nail Tech/EvaHoldingBrushPortrait.jpg",
      "/assets/portfolio_web/Eva Barnes Nail Tech/EvaNailPolishBackground-3.jpg",
      "/assets/portfolio_web/Eva Barnes Nail Tech/EvaStandingPortait-2.jpg",
      "/assets/portfolio_web/Eva Barnes Nail Tech/EvaStandingPortait-5.jpg"
    ],
    description: "Professional headshot session for business branding and LinkedIn profile",
    technologies: ["Business Headshots", "Professional Lighting", "Brand Photography"],
    challenge: "Professional needed high-quality headshots for business branding and online presence",
    solution: "Professional headshot session with studio lighting and multiple outfit changes",
    results: [
      "Used photos for business cards and website",
      "Increased professional credibility",
      "5-star Google review"
    ],
    timeline: "1 hour",
    testimonial: {
      quote: "I recently had the pleasure of working with the incredible S&J Media Collective for my headshots, and I couldn't be happier with the experience and photos. They went above and beyond by offering tips and guidance throughout the shoot!",
      author: "Eva Barnes"
    }
  },
  {
    id: 7,
    title: "Top Speed Cincy Website",
    category: "web-development",
    image: "/assets/portfolio_web/Top Speed Cincy Website/topspeed-cover.png",
    description: "Professional website for performance auto shop showcasing services, recent projects, and contact information",
    technologies: ["WordPress", "Custom Styling", "Client Project"],
    challenge: "Auto shop needed professional online presence to showcase their work and attract customers",
    solution: "Custom WordPress website with professional design, service showcase, and contact integration",
    results: [
      "Professional online presence established",
      "Easy contact and service information access",
      "Client satisfaction achieved"
    ],
    timeline: "2 weeks",
    testimonial: {
      quote: "The website perfectly represents our shop and has brought in several new customers!",
      author: "Top Speed Cincy Owner"
    }
  },
  {
    id: 5,
    title: "Leo Ramirez Tattoo Artist",
    category: "photography",
    image: "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-7.jpg",
    gallery: [
      "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-7.jpg",
      "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-5.jpg",
      "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-3.jpg",
      "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-2.jpg",
      "/assets/portfolio_web/Leo Ramirez Tattoo Artist/LeoPerformingTattoo-1.jpg"
    ],
    description: "Professional photography session for tattoo artist showcasing his work and studio",
    technologies: ["Portrait Photography", "Studio Photography", "Professional Headshots"],
    challenge: "Tattoo artist needed professional photos for portfolio and social media marketing",
    solution: "Professional photography session showcasing both the artist and his work environment",
    results: [
      "Enhanced social media presence",
      "Professional portfolio photos",
      "Increased client inquiries"
    ],
    timeline: "1.5 hours",
    testimonial: {
      quote: "The photos perfectly capture my work and personality. They've been great for my social media and have definitely brought in new clients!",
      author: "Leo Ramirez"
    }
  },
  {
    id: 6,
    title: "Katie's Business Portraits",
    category: "photography",
    image: "/assets/portfolio_web/Katies Business Portraits/Katie'sBusinessPortraits-2.jpg",
    gallery: [
      "/assets/portfolio_web/Katies Business Portraits/Katie'sBusinessPortraits-2.jpg",
      "/assets/portfolio_web/Katies Business Portraits/Katie'sBusinessPortraits-9.jpg",
      "/assets/portfolio_web/Katies Business Portraits/Katie'sBusinessPortraits-10.jpg",
      "/assets/portfolio_web/Katies Business Portraits/Katie'sBusinessPortraits-11.jpg"
    ],
    description: "Professional business headshot session for corporate branding",
    technologies: ["Business Headshots", "Professional Lighting", "Corporate Photography"],
    challenge: "Professional needed high-quality headshots for corporate website and marketing materials",
    solution: "Professional headshot session with multiple backgrounds and outfit changes",
    results: [
      "Used for corporate website",
      "Enhanced professional image",
      "Client satisfaction achieved"
    ],
    timeline: "1 hour",
    testimonial: {
      quote: "The headshots are exactly what I needed for my professional branding. Highly recommend!",
      author: "Katie"
    }
  },
  {
    id: 8,
    title: "Rigdon Fitness Website",
    category: "web-development",
    image: "/assets/portfolio_web/Rigdon Fitness Website/rigdon-fitness-cover.jpg",
    description: "Professional fitness website with workout programs, nutrition guides, and client testimonials",
    technologies: ["WordPress", "Custom Design", "Fitness Industry"],
    challenge: "Personal trainer needed professional website to showcase services and attract clients",
    solution: "Custom WordPress website with workout galleries, program information, and contact forms",
    results: [
      "Professional online presence",
      "Easy client booking system",
      "Increased client inquiries"
    ],
    timeline: "3 weeks",
    testimonial: {
      quote: "The website has been a game-changer for my business. It looks professional and has brought in many new clients!",
      author: "Rigdon Fitness Owner"
    }
  },
  {
    id: 16,
    title: "Real Estate Facebook Ad Campaign",
    category: "videography",
    image: "/assets/portfolio_web/Real Estate Facebook Ad Campaign/real-estate-ad-cover.png",
    videoUrl: "https://player.vimeo.com/video/1124056211",
    description: "Professional Facebook ad campaign video for a prominent local realtor showcasing property listings and services",
    technologies: ["Video Production", "Social Media Marketing", "Real Estate", "Facebook Ads"],
    challenge: "Realtor needed compelling video content for Facebook advertising to generate leads and showcase properties",
    solution: "Professional video production with strategic messaging, property showcases, and call-to-action optimization for Facebook advertising",
    results: [
      "Increased lead generation for realtor",
      "Higher engagement on Facebook ads",
      "Professional brand representation"
    ],
    timeline: "1 week",
    testimonial: {
      quote: "The video perfectly captured our brand and has been incredibly effective for our Facebook advertising campaigns!",
      author: "Local Realtor"
    }
  }
];

export const getProjectById = (id: number): Project | undefined => {
  return projects.find(project => project.id === id);
};
