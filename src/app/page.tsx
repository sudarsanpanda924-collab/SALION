import { BookingSection } from "@/components/sections/BookingSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExpertsSection } from "@/components/sections/ExpertsSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TransformationsSection } from "@/components/sections/TransformationsSection";
import { AnimatedShell } from "@/components/AnimatedShell";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { getServices, getStylists, getTestimonials } from "@/lib/data";

export default async function Home() {
  const [services, stylists, testimonials] = await Promise.all([
    getServices(),
    getStylists(),
    getTestimonials(),
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Aura Salon",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
    telephone: "+1 212 555 0198",
    email: "hello@aurasalon.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "18 Gold Avenue",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10001",
      addressCountry: "US",
    },
    priceRange: "$$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1200",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LoadingScreen />
      <AnimatedShell />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection services={services} />
        <TransformationsSection />
        <ExpertsSection stylists={stylists} />
        <ReviewsSection testimonials={testimonials} />
        <InstagramSection />
        <MembershipSection />
        <BookingSection services={services} stylists={stylists} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
