import { Button } from "@/components/ui/button";
import Image from "next/image";
import HeroSection from "@/components/landing-page/hero-section";
import FeatureSection from "@/components/landing-page/feature-section";
import ResentlyLaunchProducts from "@/components/landing-page/resently-launch-products";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <ResentlyLaunchProducts />
    </div>
  );
}
