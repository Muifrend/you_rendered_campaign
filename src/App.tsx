import { GrainOverlay } from "./components/primitives/GrainOverlay";
import { Hero } from "./components/Hero";
import { WhyBuild } from "./components/WhyBuild";
import { WhyNow } from "./components/WhyNow";
import { WalkAway } from "./components/WalkAway";
import { EventEssentials } from "./components/EventEssentials";
import { FinalCTA } from "./components/FinalCTA";

function App() {
  return (
    <main className="bg-black min-h-screen">
      <GrainOverlay />
      <Hero />
      <WhyBuild />
      <WhyNow />
      <WalkAway />
      <EventEssentials />
      <FinalCTA />
    </main>
  );
}

export default App;
