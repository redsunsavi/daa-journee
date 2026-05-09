import Hero from "@/components/sections/Hero";
import Manifest from "@/components/sections/Manifest";
import Categories from "@/components/sections/Categories";
import CapsulePinned from "@/components/sections/CapsulePinned";
import AIPreview from "@/components/sections/AIPreview";
import LookbookGrid from "@/components/sections/LookbookGrid";
import VideoSlider from "@/components/sections/VideoSlider";
import MarqueeBar from "@/components/sections/MarqueeBar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifest />
      <Categories />
      <CapsulePinned />
      <AIPreview />
      <LookbookGrid />
      <VideoSlider />
      <MarqueeBar />
    </>
  );
}
