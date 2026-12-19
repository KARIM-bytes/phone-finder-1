import { useState } from "react";
import { useLocation } from "wouter";
import ProgressSteps from "@/components/ui/progress-steps";
import BudgetStep from "@/components/steps/BudgetStep";
import PreferencesStep from "@/components/steps/PreferencesStep";
import RecommendationsStep from "@/components/steps/RecommendationsStep";
import DetailedPhoneStep from "@/components/steps/DetailedPhoneStep";
import { PhoneFinderProvider } from "@/context/PhoneFinderContext";

// Simple step mapping for clear navigation
const STEPS = {
  BUDGET: "budget",
  PREFERENCES: "preferences",
  RECOMMENDATIONS: "recommendations",
  DETAILS: "details"
};

const PhoneFinder = () => {
  const [location] = useLocation();
  
  // Determine which step to show based on URL path
  const getStep = () => {
    if (location.includes(STEPS.PREFERENCES)) return 2;
    if (location.includes(STEPS.RECOMMENDATIONS)) return 3;
    if (location.includes(STEPS.DETAILS)) return 4;
    return 1; // Default to budget step
  };
  
  const currentStep = getStep();
  console.log(`Current URL: ${location}, Current step: ${currentStep}`);
  
  // Render the appropriate step component
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return <BudgetStep />;
      case 2: return <PreferencesStep />;
      case 3: return <RecommendationsStep />;
      case 4: return <DetailedPhoneStep />;
      default: return <BudgetStep />;
    }
  };

  return (
    <div className="purple-gradient-bg min-h-screen">
      <PhoneFinderProvider>
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="font-gloock text-3xl md:text-4xl text-center mb-3">Find your perfect phone</h2>
            <p className="text-gray-600 text-center mb-10">
              Tell us what matters to you, and we'll recommend the best smartphones that fit your needs and budget
            </p>
            
            {/* Progress Tracker */}
            <ProgressSteps currentStep={currentStep} />
            
            {/* Current Step */}
            {renderCurrentStep()}
          </div>
        </section>
      </PhoneFinderProvider>
    </div>
  );
};

export default PhoneFinder;
