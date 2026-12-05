import { getCampaignPageData } from "@/lib/cms/client";
import { MockModeBanner } from "@/components/ui/MockModeBanner";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { CharterSection } from "@/components/sections/CharterSection";
import { HpcAppealsSection } from "@/components/sections/HpcAppealsSection";
import { VoicesGallerySection } from "@/components/sections/VoicesGallerySection";
import { ParticipateSection } from "@/components/sections/ParticipateSection";
import { AboutFooter } from "@/components/sections/AboutFooter";

export default async function HomePage() {
  const data = await getCampaignPageData();

  return (
    <div className="min-h-full flex flex-col bg-[#F4F1EA] text-[#181E1A] selection:bg-[#C2411D] selection:text-[#F4F1EA] w-full overflow-x-clip">
      {/* Mock Mode Top Banner */}
      <MockModeBanner isMockMode={data.isMockMode} />

      {/* Sticky Top Navbar */}
      <Navbar settings={data.siteSettings} />

      {/* Main Single-Page Campaign Content */}
      <main className="flex-1 w-full overflow-x-clip">
        {/* Hero Section */}
        <HeroSection settings={data.siteSettings} />

        {/* Charter: Protect the Aravallis */}
        <CharterSection />

        {/* Appeals & Letters to the HPC */}
        <HpcAppealsSection
          settings={data.siteSettings}
          officialLetters={data.officialLetters}
          supporterDirectory={data.supporterDirectory}
        />

        {/* Citizen Voices */}
        <VoicesGallerySection
          settings={data.siteSettings}
          regions={data.regions}
          videos={data.citizenVideos}
        />

        {/* Participate */}
        <ParticipateSection
          settings={data.siteSettings}
          demoVideos={data.demoVideos}
          samplePosters={data.samplePosters}
        />
      </main>

      {/* Contacts & Channels Footer */}
      <AboutFooter settings={data.siteSettings} />
    </div>
  );
}
