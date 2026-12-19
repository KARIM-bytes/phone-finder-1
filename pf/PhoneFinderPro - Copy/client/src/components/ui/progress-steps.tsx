import { CheckIcon } from "@/components/icons";

type ProgressStepProps = {
  step: number;
  label: string;
  currentStep: number;
};

const ProgressStep = ({ step, label, currentStep }: ProgressStepProps) => {
  const isActive = step === currentStep;
  const isCompleted = step < currentStep;
  
  const stepClasses = `
    flex items-center justify-center w-10 h-10 rounded-full
    relative z-[2] 
    ${isActive ? 'active-step' : ''}
    ${isCompleted ? 'completed-step' : 'bg-white text-gray-800'}
    font-medium
  `;

  const labelClasses = `
    absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-sm font-medium
    ${isActive || isCompleted ? 'text-purple-600' : 'text-gray-900'}
  `;

  return (
    <div className={stepClasses}>
      {isCompleted ? (
        <CheckIcon className="h-5 w-5" />
      ) : (
        <span>{step}</span>
      )}
      <span className={labelClasses}>
        {label}
      </span>
    </div>
  );
};

type ProgressStepsProps = {
  currentStep: number;
};

const ProgressSteps = ({ currentStep }: ProgressStepsProps) => {
  console.log(`ProgressSteps rendering with currentStep: ${currentStep}`);
  
  // Calculate progress percentage based on current step
  const progressPercentage = () => {
    switch (currentStep) {
      case 1: return 25;
      case 2: return 50;
      case 3: return 75;
      case 4: return 100;
      default: return 0;
    }
  };

  return (
    <div className="relative flex justify-between mb-12 px-6">
      {/* Base line */}
      <div className="progress-line"></div>
      
      {/* Active line */}
      <div className={`progress-line active-line`} style={{ width: `${progressPercentage()}%` }}></div>
      
      {/* Steps */}
      <ProgressStep step={1} label="Budget" currentStep={currentStep} />
      <ProgressStep step={2} label="Preferences" currentStep={currentStep} />
      <ProgressStep step={3} label="Recommendations" currentStep={currentStep} />
      <ProgressStep step={4} label="Overview" currentStep={currentStep} />
    </div>
  );
};

export default ProgressSteps;
