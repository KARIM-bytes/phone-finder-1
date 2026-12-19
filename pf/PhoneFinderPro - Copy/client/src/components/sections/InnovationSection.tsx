import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Import the video 
import phoneVideoPath from '@assets/phone video.mp4';

const InnovationSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Use IntersectionObserver to play the video when it's in view
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoElement.play().catch(error => {
              console.log("Video autoplay failed:", error);
              // User interaction might be required for autoplay
            });
          } else {
            videoElement.pause();
          }
        });
      },
      { threshold: 0.3 } // When 30% of the video is visible
    );
    
    observer.observe(videoElement);
    
    return () => {
      if (videoElement) observer.unobserve(videoElement);
    };
  }, []);
  
  return (
    <section id="innovation" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-5xl">
        <h2 className="font-gloock text-3xl md:text-4xl text-center mb-6">See Innovation in Action</h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
          Experience the seamless journey of finding your perfect smartphone with our intuitive interface and intelligent recommendation engine.
        </p>
        
        <motion.div 
          className="relative rounded-xl overflow-hidden shadow-xl mx-auto max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <video 
            ref={videoRef}
            className="w-full h-auto" 
            muted 
            loop 
            playsInline
            preload="auto"
          >
            <source src={phoneVideoPath} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Gradient overlay at the bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
          
          {/* Play button overlay for mobile (in case autoplay fails) */}
          <button 
            className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity"
            onClick={() => videoRef.current?.play()}
            aria-label="Play video"
          >
            <div className="bg-white/90 rounded-full p-4">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" />
              </svg>
            </div>
          </button>
        </motion.div>
        
        <div className="mt-12 text-center">
          <p className="font-medium text-lg bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
            Smarter decisions. Better phones. Happier users.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;