// EDIT YOUR DETAILS HERE
export const DATA = {
  name: "Gokul",
  tagline: "I build it, design it, shoot it, cut it and market it.",
  email: "",        // e.g. "name@example.com"
  phone: "",        // WhatsApp number with country code, digits only
  socials: { Instagram: "", YouTube: "", LinkedIn: "" },   // full URLs
  scenes: [
    { role: "Developer", title: "The Builder", hue: 210,
      text: "Websites and web apps that load fast, work on every screen and do their job.",
      tags: ["Websites", "Web apps", "Landing pages"] },
    { role: "Designer", title: "The Visionary", hue: 285,
      text: "Brand visuals, interfaces and creatives with a clear idea behind every frame.",
      tags: ["UI / UX", "Branding", "Social creatives"],
      // A clip that plays as you scroll: numbered frames 001.webp ... in this folder.
      frames: { path: "/media/scenes/designer", count: 96 } },
    { role: "Video Editor", title: "The Cut", hue: 355,
      text: "Pacing, sound and colour that keep people watching until the last second.",
      tags: ["Reels", "Colour grading", "Motion graphics"] },
    { role: "Meta Ads Marketer", title: "The Reach", hue: 160,
      text: "Facebook and Instagram campaigns planned, tested and tuned around real results.",
      tags: ["Meta Ads", "Targeting", "Creative testing"] },
    { role: "Ad Filmmaker", title: "The Director", hue: 32,
      text: "Ad films from script to screen: stories that make a brand worth remembering.",
      tags: ["Concept", "Direction", "Production"] }
  ],
  // Put files in public/media and use paths like "/media/film.mp4".
  // image: poster picture, shot: desktop screenshot of a website, video: .mp4 file,
  // link: web address. Leave "" if none.
  projects: [
    { title: "RUA by Ajmi Anzari", kind: "Website · E-commerce", hue: 345,
      text: "Online store for a Kerala couture label: shop, cart, cash on delivery, WhatsApp orders for bridal pieces and an admin for products and orders.",
      image: "/media/work/rua-phone.jpg", shot: "/media/work/rua-desktop.jpg", video: "/media/work/rua.mp4", link: "" },
    { title: "Hox Infotech", kind: "Website · Company", hue: 140,
      text: "Company site for a Kochi tech studio: services, Hox AI Tutor and a logo you can grab and throw.",
      image: "/media/work/hox-phone.jpg", shot: "/media/work/hox-desktop.jpg", video: "/media/work/hox.mp4", link: "" },
    { title: "Hox AI Tutor", kind: "Website · Product launch", hue: 40,
      text: "Launch page for an AI tutor: a study desk that comes alive frame by frame as you scroll, from doubt to discovery.",
      image: "/media/work/tutor-phone.jpg", shot: "/media/work/tutor-desktop.jpg", video: "", link: "" },
    { title: "Hox Infotech: First Cut", kind: "Website · Scroll film", hue: 220,
      text: "The first Hox Infotech site: a scroll-driven film sequence that opens into services, process and a contact form.",
      image: "/media/work/hox1-phone.jpg", shot: "/media/work/hox1-desktop.jpg", video: "", link: "" },
    { title: "Maps Lead Finder", kind: "Web app · Tool", hue: 200,
      text: "Searches Google Maps for businesses without a website and exports them as leads. React interface on a NestJS API.",
      image: "/media/work/leads-phone.jpg", shot: "/media/work/leads-desktop.jpg", video: "", link: "" },
    { title: "Project One",   kind: "Ad film",   text: "Add one line about this project.", hue: 32,  image: "", video: "", link: "" },
    { title: "Project Three", kind: "Design",    text: "Add one line about this project.", hue: 285, image: "", video: "", link: "" },
    { title: "Project Four",  kind: "Meta ads",  text: "Add one line about this project.", hue: 160, image: "", video: "", link: "" }
  ]
};
