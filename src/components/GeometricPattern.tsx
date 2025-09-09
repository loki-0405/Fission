import { useEffect, useState } from "react";

interface Dot {
  id: number;
  originalX: number;
  originalY: number;
  color: string;
  delay: number;
}

interface Connection {
  from: number;
  to: number;
}

const GeometricLogo = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [dots, setDots] = useState<Dot[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);

  useEffect(() => {
    
    const patternDots: Dot[] = [
     
      { id: 1, originalX: 50, originalY: 10, color: "fill-purple-500", delay: 0 },
      { id: 2, originalX: 73, originalY: 18, color: "fill-blue-500", delay: 0.1 },
      { id: 3, originalX: 88, originalY: 35, color: "fill-blue-500", delay: 0.2 },
      { id: 4, originalX: 90, originalY: 55, color: "fill-blue-500", delay: 0.3 },
      { id: 5, originalX: 82, originalY: 75, color: "fill-blue-500", delay: 0.4 },
      { id: 6, originalX: 65, originalY: 88, color: "fill-purple-500", delay: 0.5 },
      { id: 7, originalX: 50, originalY: 92, color: "fill-purple-500", delay: 0.6 },
      { id: 8, originalX: 35, originalY: 88, color: "fill-purple-500", delay: 0.7 },
      { id: 9, originalX: 18, originalY: 75, color: "fill-red-500", delay: 0.8 },
      { id: 10, originalX: 10, originalY: 55, color: "fill-red-500", delay: 0.9 },
      { id: 11, originalX: 12, originalY: 35, color: "fill-red-500", delay: 1.0 },
      { id: 12, originalX: 27, originalY: 18, color: "fill-red-500", delay: 1.1 },
      
     
      { id: 13, originalX: 40, originalY: 25, color: "fill-purple-500", delay: 0.3 },
      { id: 14, originalX: 60, originalY: 25, color: "fill-purple-500", delay: 0.4 },
      { id: 15, originalX: 72, originalY: 40, color: "fill-blue-500", delay: 0.5 },
      { id: 16, originalX: 72, originalY: 60, color: "fill-blue-500", delay: 0.6 },
      { id: 17, originalX: 60, originalY: 75, color: "fill-purple-500", delay: 0.7 },
      { id: 18, originalX: 40, originalY: 75, color: "fill-red-500", delay: 0.8 },
      { id: 19, originalX: 28, originalY: 60, color: "fill-red-500", delay: 0.9 },
      { id: 20, originalX: 28, originalY: 40, color: "fill-red-500", delay: 1.0 },
      
      
      { id: 21, originalX: 45, originalY: 42, color: "fill-black", delay: 0.2 },
      { id: 22, originalX: 55, originalY: 42, color: "fill-black", delay: 0.25 },
      { id: 23, originalX: 60, originalY: 50, color: "fill-black", delay: 0.3 },
      { id: 24, originalX: 55, originalY: 58, color: "fill-black", delay: 0.35 },
      { id: 25, originalX: 45, originalY: 58, color: "fill-black", delay: 0.4 },
      { id: 26, originalX: 40, originalY: 50, color: "fill-black", delay: 0.45 },
      { id: 27, originalX: 50, originalY: 50, color: "fill-black", delay: 0.5 }, 
    ];

    
    const patternConnections: Connection[] = [
    
      { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 },
      { from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 8 }, { from: 8, to: 9 },
      { from: 9, to: 10 }, { from: 10, to: 11 }, { from: 11, to: 12 }, { from: 12, to: 1 },
      
    
      { from: 13, to: 14 }, { from: 14, to: 15 }, { from: 15, to: 16 }, { from: 16, to: 17 },
      { from: 17, to: 18 }, { from: 18, to: 19 }, { from: 19, to: 20 }, { from: 20, to: 13 },
      
    
      { from: 21, to: 22 }, { from: 22, to: 23 }, { from: 23, to: 24 }, { from: 24, to: 25 },
      { from: 25, to: 26 }, { from: 26, to: 21 }, { from: 27, to: 21 }, { from: 27, to: 23 }, { from: 27, to: 25 },
      
     
      { from: 1, to: 13 }, { from: 2, to: 14 }, { from: 3, to: 15 }, { from: 4, to: 16 },
      { from: 5, to: 17 }, { from: 6, to: 17 }, { from: 7, to: 18 }, { from: 8, to: 18 },
      { from: 9, to: 19 }, { from: 10, to: 19 }, { from: 11, to: 20 }, { from: 12, to: 13 },
      
      
      { from: 13, to: 21 }, { from: 14, to: 22 }, { from: 15, to: 23 }, { from: 16, to: 24 },
      { from: 17, to: 25 }, { from: 18, to: 26 }, { from: 19, to: 26 }, { from: 20, to: 21 },
    ];

    setDots(patternDots);
    setConnections(patternConnections);

    
    const cycle = () => {
      setIsExpanded(true);
      setTimeout(() => setIsExpanded(false), 3000);
    };

   
    const initialTimer = setTimeout(cycle, 500);
    const interval = setInterval(cycle, 6000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const getDotPosition = (dot: Dot) => {
    return {
      x: isExpanded ? dot.originalX : 50,
      y: isExpanded ? dot.originalY : 50
    };
  };

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <svg className="w-full h-full max-w-96 max-h-96" viewBox="0 0 100 100">
        <defs>
          <pattern id="dotted" patternUnits="userSpaceOnUse" width="3" height="3">
            <circle cx="1.5" cy="1.5" r="0.3" fill="currentColor" opacity="0.6" />
          </pattern>
        </defs>
        
       
        {connections.map((connection, index) => {
          const fromDot = dots.find(d => d.id === connection.from);
          const toDot = dots.find(d => d.id === connection.to);
          
          if (!fromDot || !toDot) return null;
          
          const fromPos = getDotPosition(fromDot);
          const toPos = getDotPosition(toDot);
          
          return (
            <line
              key={`connection-${index}`}
              x1={fromPos.x}
              y1={fromPos.y}
              x2={toPos.x}
              y2={toPos.y}
              stroke="url(#dotted)"
              strokeWidth="0.5"
              className="text-gray-400 transition-all duration-2000 ease-in-out"
              style={{
                opacity: isExpanded ? 0.6 : 0,
                transitionDelay: isExpanded ? `${index * 0.02}s` : '0s'
              }}
            />
          );
        })}
        
       
        {dots.map((dot) => {
          const pos = getDotPosition(dot);
          return (
            <circle
              key={dot.id}
              cx={pos.x}
              cy={pos.y}
              r={isExpanded ? "1.5" : "0.8"}
              className={`${dot.color} transition-all duration-2000 ease-in-out`}
              style={{
                transformOrigin: `${pos.x}px ${pos.y}px`,
                transitionDelay: `${dot.delay}s`,
                opacity: isExpanded ? 1 : (dot.color === 'fill-black' ? 1 : 0.3)
              }}
            />
          );
        })}
        
        
        {!isExpanded && (
          <g className="transition-opacity duration-1000" style={{ opacity: isExpanded ? 0 : 1 }}>
            <polygon
              points="50,45 52,47 50,49 48,47"
              className="fill-gray-800 transition-all duration-1000"
            />
          </g>
        )}
      </svg>
      
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-500">
        Click to toggle • Auto-cycles every 6s
      </div>
    </div>
  );
};

export default GeometricLogo;