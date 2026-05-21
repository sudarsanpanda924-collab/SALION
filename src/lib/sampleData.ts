import type { Service, Stylist, Testimonial } from "@/lib/types";

export const salonImages = {
  heroPoster:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85",
  interior:
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=85",
};

export const sampleServices: Service[] = [
  {
    id: "service-hair-styling",
    name: "Hair Styling",
    description:
      "Editorial blowouts, sculpted waves, and red-carpet finishing tailored to your face shape.",
    price: 85,
    image_url:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "service-hair-coloring",
    name: "Hair Coloring",
    description:
      "Dimensional balayage, glossing, global color, and corrective luxury color rituals.",
    price: 140,
    image_url:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "service-bridal-makeup",
    name: "Bridal Makeup",
    description:
      "Camera-ready bridal beauty with skin prep, long-wear artistry, and veil-ready detailing.",
    price: 220,
    image_url:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "service-facial-spa",
    name: "Facial & Spa",
    description:
      "Luminous skin therapy using deep cleansing, massage, masks, and restorative aromatics.",
    price: 110,
    image_url:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "service-nail-art",
    name: "Nail Art",
    description:
      "Minimal chrome, hand-painted detail, gel extensions, and occasion-ready nail couture.",
    price: 65,
    image_url:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "service-hair-treatment",
    name: "Hair Treatment",
    description:
      "Bond repair, keratin smoothing, scalp rituals, and shine services for healthier hair.",
    price: 125,
    image_url:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
];

export const sampleStylists: Stylist[] = [
  {
    id: "stylist-elena",
    name: "Elena Voss",
    role: "Creative Color Director",
    experience: "12 years",
    specialization: "Balayage, glossing, couture color",
    image_url:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "stylist-mira",
    name: "Mira Kapoor",
    role: "Bridal Beauty Artist",
    experience: "10 years",
    specialization: "Bridal makeup, luminous skin, hair setting",
    image_url:
      "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "stylist-noah",
    name: "Noah Sterling",
    role: "Master Hair Architect",
    experience: "14 years",
    specialization: "Precision cuts, blowouts, editorial styling",
    image_url:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
  {
    id: "stylist-amara",
    name: "Amara Chen",
    role: "Skin & Spa Specialist",
    experience: "9 years",
    specialization: "Facials, scalp care, glow rituals",
    image_url:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=900&q=80",
    is_active: true,
  },
];

export const sampleTestimonials: Testimonial[] = [
  {
    id: "review-ava",
    client_name: "Ava Laurent",
    rating: 5,
    service_used: "Bridal Makeup",
    message:
      "Aura made my wedding morning feel calm, private, and unbelievably polished. The makeup lasted through twelve hours of photos.",
    image_url:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    created_at: "2026-04-18",
  },
  {
    id: "review-sophia",
    client_name: "Sophia Bennett",
    rating: 5,
    service_used: "Hair Coloring",
    message:
      "The color consultation felt like a luxury fashion fitting. My balayage is soft, glossy, and exactly what I wanted.",
    image_url:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    created_at: "2026-04-05",
  },
  {
    id: "review-maya",
    client_name: "Maya Shah",
    rating: 5,
    service_used: "Facial & Spa",
    message:
      "The facial suite is serene and beautifully designed. My skin looked lifted and bright before I even left the chair.",
    image_url:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    created_at: "2026-03-27",
  },
  {
    id: "review-claire",
    client_name: "Claire Monroe",
    rating: 5,
    service_used: "Hair Styling",
    message:
      "Best blowout in the city. It had volume, movement, and that expensive finish I can never create at home.",
    image_url:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    created_at: "2026-03-19",
  },
  {
    id: "review-leah",
    client_name: "Leah Simone",
    rating: 5,
    service_used: "Nail Art",
    message:
      "The nail art was delicate, modern, and finished perfectly. Their hygiene and attention to detail are exceptional.",
    image_url:
      "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=400&q=80",
    created_at: "2026-02-28",
  },
  {
    id: "review-isabella",
    client_name: "Isabella Moore",
    rating: 4.9,
    service_used: "Hair Treatment",
    message:
      "My hair felt silkier after one treatment. The team explained every step and recommended a plan that felt honest.",
    image_url:
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=400&q=80",
    created_at: "2026-02-11",
  },
];

export const transformationImages = [
  {
    id: "t1",
    before:
      "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=700&q=80",
    after:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "t2",
    before:
      "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=700&q=80",
    after:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "t3",
    before:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=700&q=80",
    after:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "t4",
    before:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=700&q=80",
    after:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "t5",
    before:
      "https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=700&q=80",
    after:
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "t6",
    before:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=700&q=80",
    after:
      "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=700&q=80",
  },
];

export const instagramImages = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80",
];
