import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import phoenixLogo from "@assets/Blue_Gradient_Modern_Air_Travel_Instagram_Post__1_-removebg-preview_edited.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "Find My Phone", path: "/find-my-phone" },
    { name: "About", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <img 
            src={phoenixLogo} 
            alt="Innov8 Logo" 
            className="h-10 w-auto" 
          />
          <span className="ml-2 text-xl font-gloock">Innov8</span>
        </Link>
        
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              className={`py-2 ${location === item.path ? 'px-4 bg-gray-100 text-textDark font-medium rounded' : 'text-textDark'}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        
        <Button 
          variant="ghost" 
          className="md:hidden p-2" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white py-4 px-4 shadow-md">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`py-2 ${location === item.path ? 'px-4 bg-gray-100 text-textDark font-medium rounded' : 'text-textDark'}`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
