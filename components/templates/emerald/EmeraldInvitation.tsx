import EnvelopeEntrance from "./EnvelopeEntrance";
import Hero from "./Hero";
import IntroQuote from "./IntroQuote";
import DateReveal from "./DateReveal";
import MediaShowcase from "./MediaShowcase";
import CoupleStory from "./CoupleStory";
import Countdown from "./Countdown";
import Timeline from "./Timeline";
import Gallery from "./Gallery";
import Venue from "./Venue";
import RSVPForm from "./RSVPForm";
import Footer from "./Footer";

export default function EmeraldInvitation({ embedded = false }: { embedded?: boolean }) {
  return (
    <main
      className={
        embedded
          ? "flex w-full justify-center bg-[#1F3D26] py-8"
          : "flex min-h-app w-full justify-center bg-[#1F3D26] sm:py-8"
      }
    >
      <div className="relative w-full max-w-md overflow-hidden bg-ivory shadow-[0_0_120px_rgba(0,0,0,0.5)] sm:rounded-[2.5rem] sm:border sm:border-emerald/20">
        <EnvelopeEntrance autoOpen={embedded}>
          <div className="no-scrollbar">
            <Hero embedded={embedded} />
            <IntroQuote />
            <DateReveal />
            <MediaShowcase />
            <CoupleStory />
            <Countdown />
            <Timeline />
            <Gallery />
            <Venue />
            <RSVPForm />
            <Footer />
          </div>
        </EnvelopeEntrance>
      </div>
    </main>
  );
}
