import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BackIcon } from "@/components/icons";
import { Skeleton } from "@/components/ui/skeleton";
import { Phone } from "@/context/PhoneFinderContext";

const DetailedPhoneStep = () => {
  const [, setLocation] = useLocation();
  const params = useParams();
  const phoneId = params.id ? parseInt(params.id) : null;
  const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);
  
  // Try to get phone from session storage first
  useEffect(() => {
    const savedPhone = sessionStorage.getItem('phoneFinder_selectedPhone');
    if (savedPhone) {
      try {
        const parsedPhone = JSON.parse(savedPhone);
        setSelectedPhone(parsedPhone);
      } catch (error) {
        console.error("Error parsing saved phone:", error);
      }
    }
  }, []);
  
  // If we have an ID param but no selected phone from storage, fetch it
  const { data: fetchedPhone, isLoading } = useQuery({
    queryKey: ['/api/phones', phoneId],
    queryFn: async () => {
      if (!phoneId) return null;
      
      try {
        const response = await fetch(`/api/phones/${phoneId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch phone with ID ${phoneId}`);
        }
        const data = await response.json();
        return data;
      } catch (error) {
        console.error("Error fetching phone:", error);
        return null;
      }
    },
    enabled: Boolean(phoneId) && !selectedPhone,
  });
  
  // Update selected phone when fetched
  useEffect(() => {
    if (fetchedPhone && !selectedPhone) {
      setSelectedPhone(fetchedPhone);
      // Store it in session storage
      sessionStorage.setItem('phoneFinder_selectedPhone', JSON.stringify(fetchedPhone));
    }
  }, [fetchedPhone, selectedPhone]);

  if (isLoading || !selectedPhone) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-md">
        <button 
          className="mb-6 text-gray-500"
          onClick={() => setLocation('/find-my-phone/recommendations')}
          aria-label="Go back"
        >
          <BackIcon className="h-6 w-6" />
        </button>
        
        <h3 className="font-gloock text-2xl mb-6 text-center">Know your new phone</h3>
        <p className="text-center text-gray-600 mb-8">Get to know your new phone before you decide to take it home!</p>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <Skeleton className="w-full h-80 rounded-xl mb-2" />
            <Skeleton className="w-full h-2 rounded-full" />
          </div>
          <div className="md:w-1/2">
            <Skeleton className="w-3/4 h-8 mb-4" />
            <div className="space-y-2 mb-6">
              {[...Array(9)].map((_, index) => (
                <div key={index} className="flex justify-between py-2 border-b">
                  <Skeleton className="w-1/3 h-4" />
                  <Skeleton className="w-1/2 h-4" />
                </div>
              ))}
            </div>
            
            <div className="flex gap-4">
              <Skeleton className="h-10 w-full rounded-full" />
              <Skeleton className="h-10 w-full rounded-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const {
    name,
    image,
    storage,
    ram,
    processor,
    rearCamera,
    frontCamera,
    cameraSensor,
    displayType,
    batteryCapacity,
    displaySize,
  } = selectedPhone;

  return (
    <div className="bg-white rounded-3xl p-8 shadow-md">
      <button 
        className="mb-6 text-gray-500"
        onClick={() => setLocation('/find-my-phone/recommendations')}
        aria-label="Go back"
      >
        <BackIcon className="h-6 w-6" />
      </button>
      
      <h3 className="font-gloock text-2xl mb-6 text-center">Know your new phone</h3>
      <p className="text-center text-gray-600 mb-8">Get to know your new phone before you decide to take it home!</p>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img 
            src={image} 
            alt={name} 
            className="w-full rounded-xl object-contain bg-gray-50 p-6"
          />
          <div className="mt-2 bg-blue-50 h-2 rounded-full overflow-hidden">
            <Progress value={75} className="bg-primary h-full" />
          </div>
        </div>
        <div className="md:w-1/2">
          <h4 className="text-2xl font-bold mb-4">{name}</h4>
          <div className="space-y-2 mb-6">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Storage</span>
              <span className="font-medium">{storage}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">RAM</span>
              <span className="font-medium">{ram}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Processor</span>
              <span className="font-medium">{processor}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Rear Camera</span>
              <span className="font-medium">{rearCamera}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Front Camera</span>
              <span className="font-medium">{frontCamera}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Camera sensor</span>
              <span className="font-medium">{cameraSensor}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Display type</span>
              <span className="font-medium">{displayType}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Battery Capacity</span>
              <span className="font-medium">{batteryCapacity}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Display size</span>
              <span className="font-medium">{displaySize}</span>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="text-gray-900 font-medium py-2 px-6 rounded-full text-center flex-1"
            >
              Learn More
            </Button>
            <Button 
              className="purple-gradient text-white font-medium py-2 px-6 rounded-full text-center flex-1"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedPhoneStep;
