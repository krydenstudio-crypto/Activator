import { Header } from "./components/landingpage/Header";
import { Hero } from "./components/landingpage/Hero";
import { ThreeSteps } from "./components/landingpage/ThreeSteps";
import { ComprehensiveTools } from "./components/landingpage/ComprehensiveTools";
import { ActiveCampaigns } from "./components/landingpage/ActiveCampaigns";
import { BuiltForEveryone } from "./components/landingpage/BuiltForEveryone";
import { SimplePricing } from "./components/landingpage/SimplePricing";
import { SecurityTransparency } from "./components/landingpage/SecurityTransparency";
import { FAQ } from "./components/landingpage/FAQ";
import { Footer } from "./components/landingpage/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <Hero />
      <ThreeSteps />
      <ComprehensiveTools />
      <ActiveCampaigns />
      <BuiltForEveryone />
      <SimplePricing />
      <SecurityTransparency />
      <FAQ />
      <Footer />
    </div>
  );
}
