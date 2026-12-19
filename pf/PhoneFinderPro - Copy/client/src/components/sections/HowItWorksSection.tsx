import { 
  MoneyIcon, 
  StarIcon, 
  ShieldIcon, 
  CompareIcon, 
  CameraIcon, 
  BatteryIcon 
} from "@/components/icons";
import { motion } from "framer-motion";

const TimelineItem = ({ 
  step, 
  icon, 
  title, 
  description, 
  isLeft 
}: { 
  step: number; 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  isLeft: boolean;
}) => {
  return (
    <div className="flex items-start relative mb-10">
      {/* Vertical line */}
      <div className="absolute h-full w-0.5 bg-gradient-to-b from-purple-400 to-pink-500 left-1/2 transform -translate-x-1/2 top-8 z-0"></div>
      
      {/* The circle step number */}
      <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full h-8 w-8 shadow-lg">
          {step}
        </div>
      </div>
      
      {/* Content boxes - alternating left and right */}
      <div className={`flex ${isLeft ? 'mr-auto pr-12' : 'ml-auto pl-12'} w-1/2 pt-2`}>
        <div className={`${isLeft ? 'text-right' : 'text-left'} w-full`}>
          <motion.div 
            className={`bg-white p-4 rounded-xl shadow-md border border-gray-100 ${isLeft ? 'mr-6' : 'ml-6'}`}
            whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <div className={`flex items-center mb-2 ${isLeft ? 'justify-end' : 'justify-start'}`}>
              <div className={`bg-lavender-100 w-10 h-10 rounded-full flex items-center justify-center ${isLeft ? 'order-2 ml-2' : 'order-1 mr-2'}`}>
                {icon}
              </div>
              <h3 className={`font-bold text-lg ${isLeft ? 'order-1' : 'order-2'}`}>{title}</h3>
            </div>
            <p className="text-gray-600 text-sm">{description}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const HowItWorksSection = () => {
  const steps = [
    {
      icon: <MoneyIcon className="h-6 w-6 text-primary" />,
      title: "Set Your Budget",
      description: "Start by choosing your price range. We have options for every budget without compromising quality."
    },
    {
      icon: <StarIcon className="h-6 w-6 text-primary" />,
      title: "Set Your Preferences",
      description: "Tell us what matters most to you - camera quality, battery life, gaming performance, or an all-around experience."
    },
    {
      icon: <ShieldIcon className="h-6 w-6 text-primary" />,
      title: "Get Recommendations",
      description: "We'll show you 4 personalized phones that match your requirements with detailed specifications."
    },
    {
      icon: <CompareIcon className="h-6 w-6 text-primary" />,
      title: "Compare & Decide",
      description: "Compare your options side by side to make the most informed decision with confidence."
    }
  ];

  return (
    <section id="how-it-works" className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto max-w-5xl">
        <h2 className="font-gloock text-3xl md:text-4xl text-center mb-10">How It Works</h2>
        
        <div className="relative">
          {steps.map((step, index) => (
            <TimelineItem
              key={index}
              step={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isLeft={index % 2 === 0}
            />
          ))}
          
          {/* Final dot at the bottom */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full h-3 w-3"></div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="font-gloock text-2xl mb-6">Why choose Innov8?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            <motion.div 
              className="bg-white p-4 rounded-xl shadow-md border border-gray-100"
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="flex items-center mb-2">
                <div className="bg-lavender-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <BatteryIcon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-bold text-base">Fast & Simple Experience</h4>
              </div>
              <p className="text-gray-600 text-left text-xs">We take the confusion out of smartphone shopping with a straightforward, personalized process.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-4 rounded-xl shadow-md border border-gray-100"
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="flex items-center mb-2">
                <div className="bg-lavender-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <ShieldIcon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-bold text-base">Unbiased Recommendations</h4>
              </div>
              <p className="text-gray-600 text-left text-xs">We analyze real specs and user reviews to provide objective suggestions based solely on your needs.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-4 rounded-xl shadow-md border border-gray-100"
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="flex items-center mb-2">
                <div className="bg-lavender-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <CameraIcon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-bold text-base">Expert Knowledge</h4>
              </div>
              <p className="text-gray-600 text-left text-xs">Our recommendations are based on deep analysis of specs, features, and real-world performance across all price ranges.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-4 rounded-xl shadow-md border border-gray-100"
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="flex items-center mb-2">
                <div className="bg-lavender-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <StarIcon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="font-bold text-base">Time-Saving Solution</h4>
              </div>
              <p className="text-gray-600 text-left text-xs">Skip hours of research and comparison - we'll match you with the perfect phone in minutes based on what matters most to you.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
