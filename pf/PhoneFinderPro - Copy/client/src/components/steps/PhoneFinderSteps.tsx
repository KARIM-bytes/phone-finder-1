// This file is kept as a placeholder to avoid import errors but is no longer used
// The functionality has been migrated to URL-based navigation in PhoneFinder.tsx

import ProgressSteps from "@/components/ui/progress-steps";
import BudgetStep from "@/components/steps/BudgetStep";

const PhoneFinderSteps = () => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-gloock text-3xl md:text-4xl text-center mb-3">Find your perfect phone</h2>
        <p className="text-gray-600 text-center mb-10">
          Tell us what matters to you, and we'll recommend the best smartphones that fit your needs and budget
        </p>
        
        {/* Progress Tracker */}
        <ProgressSteps currentStep={1} />

        {/* Default Step */}
        <BudgetStep />
      </div>
    </section>
  );
};

export default PhoneFinderSteps;