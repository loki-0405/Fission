import { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

const Navigation = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="flex items-center justify-between px-2 md:px-4 py-2 bg-background border-b border-border/50 relative z-50">
       
        <div className="flex items-center gap-2 px-20">
          <img src="/logo.png" alt="Logo" className="h-13 w-12" />
         <span className="text-3xl font-bold font-mono">leo9</span>
        </div>

       
        <div className="hidden md:flex items-center gap-8">
          <a href="#work" className="text-foreground hover:text-primary transition-colors font-normal">
            Work
          </a>
          <div className="flex items-center gap-2">
            <a href="#services" className="text-foreground hover:text-primary transition-colors font-normal">
              Services
            </a>
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
          </div>
          <a href="#clients" className="text-foreground hover:text-primary transition-colors font-normal">
            Clients
          </a>
          <div className="flex items-center gap-2">
            <a href="#about" className="text-foreground hover:text-primary transition-colors font-normal">
              About
            </a>
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
          </div>
          <a href="#knowledge" className="text-foreground hover:text-primary transition-colors font-normal">
            Knowledge
          </a>
        </div>

       
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-accent"
          >
            {theme === 'light' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
          
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-medium"
          >
            Contact
          </Button>
        </div>

       
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-accent"
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="rounded-full hover:bg-accent"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

    
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-[73px] left-0 right-0 bg-background border-b border-border/50 z-40 animate-fade-in">
          <div className="px-4 py-6 space-y-4">
            <a 
              href="#work" 
              className="block text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Work
            </a>
            <a 
              href="#services" 
              className="block text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </a>
            <a 
              href="#clients" 
              className="block text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Clients
            </a>
            <a 
              href="#about" 
              className="block text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#knowledge" 
              className="block text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Knowledge
            </a>
            <Button 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;