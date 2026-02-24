import HeroSection from "@/components/HeroSection";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import BestStrategy from "@/components/BestStrategy";
import TradingResults from "@/components/TradingResults";
import TradingHistory from "@/components/TradingHistory";

const Index = () => {
  return (
    <div className="bg-background min-h-screen">
      <HeroSection />
      <ExecutiveSummary />
      <BestStrategy />
      <TradingResults />
      <TradingHistory />
    </div>
  );
};

export default Index;
