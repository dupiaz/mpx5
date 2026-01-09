
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Problem from './components/Problem.tsx';
import Solution from './components/Solution.tsx';
import VideoSection from './components/VideoSection.tsx';
import ProductCore from './components/ProductCore.tsx';
import MarketTiming from './components/MarketTiming.tsx';
import Roadmap from './components/Roadmap.tsx';
import SocialProof from './components/SocialProof.tsx';
import Guide from './components/Guide.tsx';
import FAQ from './components/FAQ.tsx';
import FinalCTA from './components/FinalCTA.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <VideoSection />
        <ProductCore />
        <MarketTiming />
        <Roadmap />
        <SocialProof />
        <Guide />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
