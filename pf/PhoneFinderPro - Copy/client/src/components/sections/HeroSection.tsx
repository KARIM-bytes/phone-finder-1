import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import iphone13Pro from "@assets/Iphone 13.jpg";
import pixel7aPro from "@assets/Google Pixel 7a.jpg";
import phoenixLogo from "@assets/Blue_Gradient_Modern_Air_Travel_Instagram_Post__1_-removebg-preview_edited.png";

const HeroSection = () => {
  const [activeImage, setActiveImage] = useState(0);
  
  const phoneImages = [
    iphone13Pro,
    pixel7aPro
  ];
  
  const phoneNames = ["iPhone 13", "Google Pixel 7a"];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((current) => (current === 0 ? 1 : 0));
    }, 8000); // Change image every 8 seconds
    
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);
  
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl flex flex-col-reverse md:flex-row items-center">
        <div className="md:w-1/2 md:pr-12 mt-10 md:mt-0">
          <div className="flex items-start mb-8">
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut"
              }}
            >
              <img 
                src={phoenixLogo} 
                alt="Innov8 Phoenix Logo" 
                className="h-36 w-auto" 
              />
            </motion.div>
          </div>
          <h1 className="font-gloock text-5xl text-gray-900 mb-4 whitespace-nowrap">Limitless potential</h1>
          <h2 className="font-gloock text-5xl text-primary mb-6 whitespace-nowrap">Infinite possibilities</h2>
          <p className="text-gray-600 mb-8">
            Find your perfect smartphone match in minutes. Tell us your budget and preferences, and we'll find the best options for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="find-phone-btn px-8 py-6">
              <Link href="/find-my-phone">Find your phone</Link>
            </Button>
            <Button asChild className="how-it-works-btn px-8 py-6">
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>
        </div>
        <div className="md:w-1/2">
          <div className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="rounded-2xl w-full h-[450px] bg-gradient-to-b from-gray-800 to-black overflow-hidden flex items-center justify-center relative">
              {phoneImages.map((src, index) => (
                <img 
                  key={index}
                  src={src} 
                  alt={phoneNames[index]} 
                  className={`w-full h-full object-contain absolute ${
                    activeImage === index ? "fade-in" : "fade-out"
                  }`}
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              ))}
            </div>
            
            {/* Progress bar - Pink/purple gradient */}
            <div className="mt-6 mb-3">
              <div className="h-3 bg-gray-200 rounded-full w-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-400 rounded-full w-3/5"></div>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex justify-between">
              <div className="h-10 bg-gray-100 rounded-full w-2/5"></div>
              <div className="h-10 bg-green-200 rounded-full w-2/5"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;