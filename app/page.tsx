import type { Metadata } from "next";
import HeroSlider from "./components/home/HeroSlider";
import HomeServices from "./components/home/HomeServices";
import HomeAbout from "./components/home/HomeAbout";
import WeavingProcess from "./components/home/WeavingProcess";
import FeaturedProjects from "./components/home/FeaturedProjects";
import TestimonialsAndSponsors from "./components/home/TestimonialsAndSponsors";
import ArtisanSection from "./components/home/ArtisanSection";
import CarpetCareAndCTA from "./components/home/CarpetCareAndCTA";

export const metadata: Metadata = {
  title:
    "Bhadohi Carpet Centre Thane | Kashmiri Silk, Persian, Turkish & Custom Carpets",
  description:
    "Visit Bhadohi Carpet Centre near White House Furniture, NH-848 Thane for authentic Kashmiri silk, Iranian & Turkish carpets, hand-tufted wool rugs, shaggy carpets & custom aada-teda rugs at direct factory prices.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <HomeServices />
      <HomeAbout />
      <WeavingProcess />
      <FeaturedProjects />
      <TestimonialsAndSponsors />
      <ArtisanSection />
      <CarpetCareAndCTA />
    </>
  );
}
