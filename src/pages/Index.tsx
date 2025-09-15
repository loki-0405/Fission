import Navigation from '@/components/Navigation';
import GeometricPattern from '@/components/GeometricPattern';
import CompanyMarquee from '@/components/CompanyMarquee';
import LionAvatar from '@/components/LionAvatar';

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-between px-1 md:px-1.5 py-1 md:py-2 gap-1.5 lg:gap-0">
       
        <div className="w-full lg:w-1/2 flex items-center justify-center order-2 lg:order-1">
          <div className="w-full max-w-md lg:max-w-none">
              <div className="relative w-full h-full flex items-center justify-center">
              <video
                className="w-full h-full max-w-96 max-h-96 object-contain"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/lion-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>

       
        <div className="w-full lg:w-1/2 lg:pl-12 text-center lg:text-left order-1 lg:order-2">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight">
              <div className="animate-fade-in text-20xl" style={{ animationDelay: "0.1s" }}>Design</div>
              <div className="animate-fade-in text-20xl" style={{ animationDelay: "0.3s" }}>Transform</div>
              <div className="animate-fade-in text-20xl" style={{ animationDelay: "0.5s" }}>Accelerate</div>
            </h1>

            <p
              className="text-lg md:text-xl text-muted-foreground max-w-md lg:max-w-md leading-relaxed mt-4 mx-auto lg:mx-0 animate-fade-in"
              style={{ animationDelay: "0.7s" }}
            >
              Redefining user experiences through Behavioural Science & AI
            </p>
          </div>
        </div>
      </main>


   
      <div className="px-8 pb-8">
        <div className="flex items-center gap-4 text-muted-foreground">
          <span>Your trusted UI UX design agency.</span>
          <CompanyMarquee />
        </div>
      </div>

     
      <LionAvatar />
    </div>
  );
};

export default Index;
