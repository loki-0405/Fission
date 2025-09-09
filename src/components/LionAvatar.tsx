import { useState, useEffect } from 'react';

const LionAvatar = () => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [autoBlinking, setAutoBlinking] = useState(false);

  const handleClick = () => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 500);
  };

  
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setAutoBlinking(true);
      setTimeout(() => setAutoBlinking(false), 150);
    }, 3000 + Math.random() * 2000); 

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="fixed bottom-4 md:bottom-8 right-4 md:right-8 z-50">
    
      <div className="absolute -top-4 -left-4 w-2 h-2 bg-purple-dot rounded-full animate-pulse floating-dot"></div>
      <div className="absolute -top-2 -right-6 w-1.5 h-1.5 bg-blue-dot rounded-full animate-pulse floating-dot" style={{ animationDelay: '1s' }}></div>
      <div className="absolute -bottom-6 -left-2 w-1 h-1 bg-red-dot rounded-full animate-pulse floating-dot" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-4 -right-4 w-1.5 h-1.5 bg-purple-dot rounded-full animate-pulse floating-dot" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-1/2 -left-8 w-1 h-1 bg-dark-dot rounded-full animate-pulse floating-dot" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/3 -right-8 w-2 h-2 bg-blue-dot rounded-full animate-pulse floating-dot" style={{ animationDelay: '2.5s' }}></div>
      
      
      <div 
        className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden cursor-pointer enhanced-lion-animation group"
        onClick={handleClick}
      >
        <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center relative">
         
          <div className="relative">
           
            <div className="absolute -inset-3 md:-inset-4 bg-gradient-to-br from-orange-600 to-orange-700 rounded-full opacity-80 mane-breathe"></div>
            
           
            <div className="relative w-10 h-10 md:w-12 md:h-12 bg-gradient-to-b from-orange-300 to-orange-400 rounded-full flex items-center justify-center">
           
              <div className="flex gap-1.5 mb-1">
                <div 
                  className={`w-1.5 h-1.5 bg-black rounded-full transition-all duration-200 ${
                    (isBlinking || autoBlinking) ? 'scale-y-0' : 'scale-y-100'
                  } eye-sparkle`}
                ></div>
                <div 
                  className={`w-1.5 h-1.5 bg-black rounded-full transition-all duration-200 ${
                    (isBlinking || autoBlinking) ? 'scale-y-0' : 'scale-y-100'
                  } eye-sparkle`}
                ></div>
              </div>
              
             
              <div className="w-1 h-1 bg-black rounded-sm absolute bottom-2 md:bottom-3 nose-twitch"></div>
              
           
              <div className="absolute bottom-1 w-3 h-0.5 bg-black/30 rounded-full"></div>
            </div>

            
            <div className="absolute left-0 top-1/2 w-4 h-px bg-black/20 -translate-x-1 whisker-left"></div>
            <div className="absolute right-0 top-1/2 w-4 h-px bg-black/20 translate-x-1 whisker-right"></div>
          </div>
        </div>
      </div>
      
     
      <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg contact-badge">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-primary rotate-45"></div>
        Contact Leo9
      </div>
    </div>
  );
};

export default LionAvatar;