import { Header } from "./components/landingpage/Header";
import { Hero } from "./components/landingpage/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <Hero />
    </div>
  );
}
