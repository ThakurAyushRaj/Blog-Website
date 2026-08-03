import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedCRMs from '../components/FeaturedCRMs';
import BlogSection from '../components/BlogSection';
import ScrollJourneyLine from '../components/ScrollJourneyLine';

const HomePage: React.FC = () => {
  return (
    <div className="relative bg-base overflow-hidden">
      <ScrollJourneyLine />
      <HeroSection />
      <BlogSection />
      <FeaturedCRMs />
    </div>
  );
};

export default HomePage;
