import { useState } from "react";
import { useLocation } from "wouter";
import { usePhoneFinder } from "@/context/PhoneFinderContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { BackIcon } from "@/components/icons";

const PRESET_BUDGETS = [
  { label: "Up to ₹15000", min: 0, max: 15000 },
  { label: "Up to ₹20000", min: 0, max: 20000 },
  { label: "Up to ₹25000", min: 0, max: 25000 },
  { label: "Up to ₹30000", min: 0, max: 30000 },
  { label: "Up to ₹40000", min: 0, max: 40000 },
  { label: "Up to ₹50000", min: 0, max: 50000 },
  { label: "Up to ₹70000", min: 0, max: 70000 },
  { label: "Up to ₹100000", min: 0, max: 100000 },
];

const BudgetStep = () => {
  // Direct URL navigation
  const [, setLocation] = useLocation();
  
  // Initialize with default budget
  const [budget, setBudget] = useState({ min: 5000, max: 50000 });
  const [sliderValue, setSliderValue] = useState<number>(budget.max);

  const handlePresetClick = (min: number, max: number) => {
    setBudget({ min, max });
    setSliderValue(max);
  };

  const handleSliderChange = (value: number[]) => {
    const newValue = value[0];
    setSliderValue(newValue);
    setBudget({ ...budget, max: newValue });
  };
  
  // Navigate to preferences using URL
  const handleContinue = () => {
    console.log("Budget continue button clicked, navigating to preferences step");
    // Store budget in sessionStorage for persistence
    sessionStorage.setItem('phoneFinder_budget', JSON.stringify(budget));
    // Navigate to preferences page
    setLocation('/find-my-phone/preferences');
  };

  return (
    <div className="bg-lavender-50 rounded-3xl p-8 shadow-md">
      {/* Back button - only visible on mobile */}
      <div className="md:hidden mb-6">
        <button 
          className="text-gray-500"
          onClick={() => setLocation('/find-my-phone')}
          aria-label="Go back"
        >
          <BackIcon className="h-6 w-6" />
        </button>
      </div>
      
      <h3 className="font-gloock text-3xl mb-3 text-center">What's your budget?</h3>
      <p className="text-center text-gray-600 mb-10">
        Select a budget range or customize your own to find phones that match your spending limit
      </p>
      
      {/* Budget Options */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {PRESET_BUDGETS.slice(0, 4).map((presetBudget) => (
          <Button
            key={presetBudget.label}
            variant="outline"
            className={`border bg-white border-gray-200 rounded-xl py-4 px-4 text-center hover:border-primary ${
              budget.max === presetBudget.max ? "border-primary bg-blue-50" : ""
            }`}
            onClick={() => handlePresetClick(presetBudget.min, presetBudget.max)}
          >
            {presetBudget.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {PRESET_BUDGETS.slice(4).map((presetBudget) => (
          <Button
            key={presetBudget.label}
            variant="outline"
            className={`border bg-white border-gray-200 rounded-xl py-4 px-4 text-center hover:border-primary ${
              budget.max === presetBudget.max ? "border-primary bg-blue-50" : ""
            }`}
            onClick={() => handlePresetClick(presetBudget.min, presetBudget.max)}
          >
            {presetBudget.label}
          </Button>
        ))}
      </div>
      
      {/* Custom Slider Section */}
      <div className="mb-8">
        <h4 className="text-lg font-medium text-center mb-2">Or set a custom budget</h4>
        <p className="text-sm text-center text-gray-500 mb-4">drag the slider to your budget</p>
        
        {/* Value Display */}
        <div className="flex justify-center mb-4">
          <div className="bg-black text-white px-4 py-2 rounded">
            ₹{sliderValue.toLocaleString('en-IN')}
          </div>
        </div>
        
        {/* Label and Slider */}
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">Price</span>
          <Slider
            value={[sliderValue]}
            min={5000}
            max={150000}
            step={1000}
            onValueChange={handleSliderChange}
            className="flex-1"
          />
        </div>
      </div>
      
      <div className="flex justify-center">
        <Button 
          className="purple-gradient py-6 px-8 rounded-full text-white font-medium"
          onClick={handleContinue}
        >
          Continue to preferences
        </Button>
      </div>
    </div>
  );
};

export default BudgetStep;
