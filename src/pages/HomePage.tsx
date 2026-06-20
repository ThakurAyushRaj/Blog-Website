import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ChartBar, Calendar } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import BenefitsSection from '../components/BenefitsSection';
import FeaturedCRMs from '../components/FeaturedCRMs';
import BlogSection from '../components/BlogSection';
import ScrollJourneyLine from '../components/ScrollJourneyLine';
import Ribbons from '../components/Ribbons';

const highlights = [
  {
    icon: Building2,
    title: 'What is Real Estate CRM?',
    description: 'A Real Estate CRM is software that helps agents and brokers manage client relationships, track leads, and streamline their sales process in one place.',
    link: '/what-is-crm',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: ChartBar,
    title: 'Benefits of CRM',
    description: 'From automated follow-ups to deep analytics — discover how a CRM transforms your productivity and helps you close more deals, faster.',
    link: '/benefits',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: Calendar,
    title: 'CRM Company Reviews',
    description: 'Compare 20 top Real Estate CRM platforms side by side. Features, pricing, pros and cons — everything you need to make the right choice.',
    link: '/companies',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
];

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
