import React, { useEffect, useRef, useState } from 'react';
import { useScrollPercentage } from '../hooks/useScrollPercentage';

const ScrollJourneyLine: React.FC = () => {
  const scrollPercentage = useScrollPercentage();
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  // Calculate dash offset: pathLength at 0% scroll, 0 at 100% scroll
  const dashOffset = pathLength - (pathLength * scrollPercentage);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 3000"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          ref={pathRef}
          d="M 200 0 
             Q 350 200 200 400 
             T 200 800 
             Q 50 1000 200 1200 
             T 200 1600 
             Q 350 1800 200 2000 
             T 200 2400 
             Q 50 2600 200 2800 
             T 200 3000"
          fill="none"
          stroke="url(#journeyGradient)"
          strokeWidth="2"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          className="transition-all duration-300 ease-out"
        />
        <defs>
          <linearGradient id="journeyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default ScrollJourneyLine;
