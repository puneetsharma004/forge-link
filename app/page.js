import { PasteBox } from "../components/system/PasteBox";
import { Header } from "../components/system/Header";
import { Hero } from "../components/system/Hero";
import { ResultCard } from "../components/system/ResultCard";
import { DetailsGrid } from "../components/system/DetailsGrid";
import { MobileNavBar } from "../components/system/MobileNavBar";

export default function Home() {
  return (
    <>
      {/*<Header />*/}
      <main className="flex-1 max-w-[800px] mx-auto px-4 md:px-0 py-8 md:py-2xl w-full relative">
        <Hero />
        <PasteBox />
        <ResultCard />
        {/*<DetailsGrid />*/}
        
        {/* Decorative background elements (Desktop only typically, but we'll apply it across) */}
        <div className="fixed bottom-0 left-0 w-full h-[500px] pointer-events-none -z-10 opacity-20">
            <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-5%] right-[-5%] w-[300px] h-[300px] bg-tertiary blur-[100px] rounded-full"></div>
        </div>
      </main>
      <MobileNavBar />
    </>
  );
}
