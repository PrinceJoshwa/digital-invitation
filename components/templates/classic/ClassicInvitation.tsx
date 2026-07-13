import DoorEntrance from "@/components/DoorEntrance";
import Hero from "@/components/Hero";
import IntroQuote from "@/components/IntroQuote";
import ScratchReveal from "@/components/ScratchReveal";
import MediaShowcase from "@/components/MediaShowcase";
import CoupleStory from "@/components/CoupleStory";
import Countdown from "@/components/Countdown";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import Venue from "@/components/Venue";
import RSVPForm from "@/components/RSVPForm";
import Footer from "@/components/Footer";
import { Divider } from "@/components/Ornament";

function SectionDivider() {
  return (
    <div className="px-6">
      <Divider />
    </div>
  );
}

export default function ClassicInvitation({ embedded = false }: { embedded?: boolean }) {
  return (
    <main
      className={
        embedded
          ? "flex w-full justify-center bg-[#050505] py-8"
          : "flex min-h-app w-full justify-center bg-[#050505] sm:py-8"
      }
    >
      <div className="relative w-full max-w-md overflow-hidden bg-ink shadow-[0_0_120px_rgba(0,0,0,0.9)] sm:rounded-[2.5rem] sm:border sm:border-gold/15">
        <DoorEntrance autoOpen={embedded}>
          <div className="no-scrollbar">
            <Hero embedded={embedded} />
            <IntroQuote />
            <SectionDivider />
            <ScratchReveal />
            <SectionDivider />
            <MediaShowcase />
            <SectionDivider />
            <CoupleStory />
            <SectionDivider />
            <Countdown />
            <SectionDivider />
            <Timeline />
            <SectionDivider />
            <Gallery />
            <SectionDivider />
            <Venue />
            <SectionDivider />
            <RSVPForm />
            <Footer />
          </div>
        </DoorEntrance>
      </div>
    </main>
  );
}
