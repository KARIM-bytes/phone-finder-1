import { 
  createContext, 
  useContext, 
  ReactNode, 
  useState, 
  useMemo, 
  useCallback, 
  useEffect 
} from "react";
import { useQuery } from "@tanstack/react-query";
import { filterPhones } from "@/lib/mock-phone-data";

export type Budget = {
  min: number;
  max: number;
};

export type Preference = "SnapMaster" | "Enduro" | "PowerPlay" | "AllRounder";

export type PhoneFeature = {
  id: string;
  name: string;
  description: string;
  icon: "SnapMaster" | "Enduro" | "PowerPlay" | "AllRounder";
};

export type Phone = {
  id: number;
  name: string;
  price: number;
  rating: number;
  storage: string;
  ram: string;
  processor: string;
  rearCamera: string;
  frontCamera: string;
  cameraSensor: string;
  displayType: string;
  batteryCapacity: string;
  displaySize: string;
  image: string;
  features: string[];
};

type PhoneFinderContextType = {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  budget: Budget;
  setBudget: (budget: Budget) => void;
  preference: Preference | null;
  setPreference: (preference: Preference | null) => void;
  recommendedPhones: Phone[];
  features: PhoneFeature[];
  selectedPhone: Phone | null;
  setSelectedPhone: (phone: Phone | null) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  isLoading: boolean;
};

const PhoneFinderContext = createContext<PhoneFinderContextType | null>(null);

export const usePhoneFinder = (): PhoneFinderContextType => {
  const context = useContext(PhoneFinderContext);
  if (context === null) {
    throw new Error('usePhoneFinder must be used within a PhoneFinderProvider');
  }
  return context;
};

export const PhoneFinderProvider = ({ children }: { children: ReactNode }) => {
  // Using reducer for robust state management
  const [state, setState] = useState({
    currentStep: 1,
    budget: { min: 5000, max: 50000 },
    preference: null as Preference | null,
    selectedPhone: null as Phone | null
  });

  // Simplified getters/setters
  const setCurrentStep = useCallback((step: number) => {
    setState(prev => ({ ...prev, currentStep: step }));
    console.log(`Step set to: ${step}`);
  }, []);

  const setBudget = useCallback((budget: Budget) => {
    setState(prev => ({ ...prev, budget }));
  }, []);

  const setPreference = useCallback((preference: Preference | null) => {
    setState(prev => ({ ...prev, preference }));
  }, []);

  const setSelectedPhone = useCallback((selectedPhone: Phone | null) => {
    setState(prev => ({ ...prev, selectedPhone }));
  }, []);

  // Navigation functions
  const goToNextStep = useCallback(() => {
    if (state.currentStep < 4) {
      console.log(`Moving to next step: ${state.currentStep + 1}`);
      setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
    }
  }, [state.currentStep]);

  const goToPreviousStep = useCallback(() => {
    if (state.currentStep > 1) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }));
    }
  }, [state.currentStep]);

  // Static features data
  const features: PhoneFeature[] = useMemo(() => [
    {
      id: "snap-master",
      name: "SnapMaster",
      description: "Superior camera quality",
      icon: "SnapMaster"
    },
    {
      id: "enduro",
      name: "Enduro",
      description: "Long-lasting battery life",
      icon: "Enduro"
    },
    {
      id: "power-play",
      name: "PowerPlay",
      description: "Gaming & performance",
      icon: "PowerPlay"
    },
    {
      id: "all-rounder",
      name: "AllRounder",
      description: "Balanced features",
      icon: "AllRounder"
    }
  ], []);

  // When recommendation step is reached, fetch phone recommendations
  const { data: recommendedPhones = [], isLoading } = useQuery({
    queryKey: [
      '/api/recommendations', 
      state.budget.min,
      state.budget.max,
      state.preference, 
      state.currentStep
    ],
    queryFn: async () => {
      if (state.currentStep < 3) return [];
      
      try {
        const url = `/api/recommendations?min=${state.budget.min}&max=${state.budget.max}${state.preference ? `&preference=${state.preference}` : ''}`;
        console.log(`Fetching from URL: ${url}`);
        
        // Try to fetch from API first
        const response = await fetch(url, {
          credentials: 'include'
        });
        
        if (!response.ok) {
          throw new Error(`Network response was not ok: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`Received ${data.length} recommendations from API`);
        return data;
      } catch (error) {
        console.error("Error fetching recommendations from API, using mock data instead:", error);
        
        // Use mock data when API fails
        const mockData = filterPhones(state.budget.min, state.budget.max, state.preference);
        console.log(`Using ${mockData.length} mock recommendations`);
        return mockData;
      }
    },
    enabled: state.currentStep >= 3,
  });

  // Auto-select first phone when reaching the detailed view
  useEffect(() => {
    if (state.currentStep === 4 && !state.selectedPhone && recommendedPhones.length > 0) {
      setSelectedPhone(recommendedPhones[0]);
    }
  }, [state.currentStep, state.selectedPhone, recommendedPhones, setSelectedPhone]);

  // Create the context value
  const contextValue = useMemo(() => ({
    currentStep: state.currentStep,
    setCurrentStep,
    budget: state.budget,
    setBudget,
    preference: state.preference,
    setPreference,
    recommendedPhones,
    features,
    selectedPhone: state.selectedPhone,
    setSelectedPhone,
    goToNextStep,
    goToPreviousStep,
    isLoading
  }), [
    state, 
    setCurrentStep, 
    setBudget, 
    setPreference, 
    recommendedPhones, 
    features, 
    setSelectedPhone,
    goToNextStep, 
    goToPreviousStep,
    isLoading
  ]);

  return (
    <PhoneFinderContext.Provider value={contextValue}>
      {children}
    </PhoneFinderContext.Provider>
  );
};