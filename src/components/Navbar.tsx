import React from 'react';
import { Link } from 'react-router-dom';
import { BubbleMenu } from './BubbleMenu';

const Navbar: React.FC = () => {
  const bubbleItems = [
    { label: 'Insights', href: '#', rotation: -5, hoverStyles: { bgColor: '#DB4A2B', textColor: '#E4E2DD' } },
    { label: 'CRM Reviews', href: '/companies', rotation: 5, hoverStyles: { bgColor: '#F8A348', textColor: '#1E1E1E' } },
    { label: 'Growth', href: '#', rotation: 8, hoverStyles: { bgColor: '#FF89A9', textColor: '#1E1E1E' } },
    { label: 'About', href: '#', rotation: -5, hoverStyles: { bgColor: '#1E1E1E', textColor: '#E4E2DD' } }
  ];

  return (
    <nav className="pointer-events-none z-50">
      <BubbleMenu 
        useFixedPosition={true}
        menuBg="#E4E2DD"
        menuContentColor="#1E1E1E"
        logo={
          <Link to="/" className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary">
            Estate Journal
          </Link>
        }
        items={bubbleItems}
        className="top-6"
      />
    </nav>
  );
};

export default Navbar;

