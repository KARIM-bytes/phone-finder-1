import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BackIcon, CameraIcon, BatteryIcon, StarIcon } from "@/components/icons";
import gamepadIconPath from "@assets/gamepad.png";

// Define feature types
export type Preference = "SnapMaster" | "Enduro" | "PowerPlay" | "AllRounder" | null;

export type PhoneFeature = {
  id: string;
  name: string;
  description: string;
  icon: "SnapMaster" | "Enduro" | "PowerPlay" | "AllRounder";
};

const PreferencesStep = () => {
  const [, setLocation] = useLocation();
  const [preference, setPreference] = useState<Preference>(null);
  
  // Define features
  const features: PhoneFeature[] = [
    {
      id: "snap-master",
      name: "SnapMaster",
      description: "You prioritize taking great photos and videos",
      icon: "SnapMaster"
    },
    {
      id: "enduro",
      name: "Enduro",
      description: "You want a phone that lasts all day and then some",
      icon: "Enduro"
    },
    {
      id: "power-play",
      name: "PowerPlay",
      description: "You need top performance for gaming and multitasking",
      icon: "PowerPlay"
    },
    {
      id: "all-rounder",
      name: "AllRounder",
      description: "You want balanced performance in all areas",
      icon: "AllRounder"
    }
  ];
  
  // Load saved preferences if any
  useEffect(() => {
    const savedPreference = sessionStorage.getItem('phoneFinder_preference');
    if (savedPreference) {
      setPreference(savedPreference as Preference);
    }
  }, []);

  const handlePreferenceSelect = (newPreference: string) => {
    console.log("Setting preference to:", newPreference);
    const typedPreference = newPreference as Preference;
    setPreference(typedPreference);
    
    // Save to session storage
    sessionStorage.setItem('phoneFinder_preference', typedPreference || '');
    
    // Navigate to recommendations
    setLocation('/find-my-phone/recommendations');
  };

  // Custom component for gamepad icon with proper sizing
  const GamepadIcon = () => (
    <img src={gamepadIconPath} alt="Gamepad" className="h-6 w-6" />
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'SnapMaster':
        return <CameraIcon className="h-6 w-6 text-amber-500" />;
      case 'Enduro':
        return <BatteryIcon className="h-6 w-6 text-blue-500" />;
      case 'PowerPlay':
        return <GamepadIcon />;
      case 'AllRounder':
        return <StarIcon className="h-6 w-6 text-green-500" />;
      default:
        return null;
    }
  };

  const getColorClass = (iconName: string) => {
    switch (iconName) {
      case 'SnapMaster':
        return 'bg-amber-100';
      case 'Enduro':
        return 'bg-blue-100';
      case 'PowerPlay':
        return 'bg-purple-100';
      case 'AllRounder':
        return 'bg-green-100';
      default:
        return 'bg-gray-100';
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.1)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 10
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 15,
        delay: 0.2
      }
    },
    hover: {
      scale: 1.2,
      rotate: [0, -10, 10, -5, 5, 0],
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="bg-lavender-50 rounded-3xl p-8 shadow-md">
      <motion.button 
        className="mb-6 text-gray-500"
        onClick={() => setLocation('/find-my-phone')}
        aria-label="Go back"
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
      >
        <BackIcon className="h-6 w-6" />
      </motion.button>
      
      <motion.h3 
        className="font-gloock text-3xl mb-4 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        What matters most to you?
      </motion.h3>
      
      <motion.p 
        className="text-center text-gray-600 mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Select the feature that is most important to you. We'll use your preference to find the perfect phone for your needs.
      </motion.p>
      
      {/* Preference Options */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            className={`border ${preference === feature.icon ? 'border-primary shadow-lg' : 'border-gray-200'} 
              bg-white rounded-2xl py-6 px-6 text-left hover:border-primary flex items-center cursor-pointer`}
            onClick={() => handlePreferenceSelect(feature.icon)}
            variants={itemVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <motion.div 
              className={`${getColorClass(feature.icon)} rounded-full p-4 mr-5`}
              variants={iconVariants}
              whileHover="hover"
            >
              {getIcon(feature.icon)}
            </motion.div>
            <div>
              <div className="font-bold text-lg">{feature.name}</div>
              <div className="text-sm text-gray-600">{feature.description}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default PreferencesStep;
