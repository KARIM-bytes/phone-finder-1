import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import PhoneCard from "../ui/phone-card";
import { Button } from "../ui/button";
import { BackIcon } from "../icons";
import { Skeleton } from "../ui/skeleton";
import { Preference } from "./PreferencesStep";
import { Phone } from "../../context/PhoneFinderContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { filterPhones } from "../../lib/mock-phone-data";

const RecommendationsStep = () => {
  const [, setLocation] = useLocation();
  const [preference, setPreference] = useState<Preference>(null);
  const [budget, setBudget] = useState({ min: 5000, max: 50000 });
  const [currentPage, setCurrentPage] = useState(1);
  const phonesPerPage = 8; // Show 8 phones per page
  
  // Load saved preferences and budget from session storage
  useEffect(() => {
    const savedPreference = sessionStorage.getItem('phoneFinder_preference');
    const savedBudget = sessionStorage.getItem('phoneFinder_budget');
    
    if (savedPreference) {
      setPreference(savedPreference as Preference);
    }
    
    if (savedBudget) {
      try {
        const parsedBudget = JSON.parse(savedBudget);
        setBudget(parsedBudget);
      } catch (error) {
        console.error("Error parsing saved budget:", error);
      }
    }
  }, []);

  // Fetch recommendations based on budget and preference
  const { data: recommendedPhones = [], isLoading } = useQuery({
    queryKey: ['/api/recommendations', budget.min, budget.max, preference],
    queryFn: async () => {
      try {
        const url = `/api/recommendations?min=${budget.min}&max=${budget.max}${preference ? `&preference=${preference}` : ''}`;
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
        const mockData = filterPhones(budget.min, budget.max, preference);
        console.log(`Using ${mockData.length} mock recommendations`);
        return mockData;
      }
    },
    enabled: Boolean(budget),
  });

  const handlePhoneSelect = (phone: Phone) => {
    // Save selected phone in session storage
    sessionStorage.setItem('phoneFinder_selectedPhone', JSON.stringify(phone));
    // Navigate to detail page
    setLocation(`/find-my-phone/details/${phone.id}`);
  };

  // Organize phones by category based on their features or ratings
  const phonesByCategory = React.useMemo(() => {
    const categories = {
      SnapMaster: [] as Phone[],
      Enduro: [] as Phone[],
      PowerPlay: [] as Phone[],
      AllRounder: [] as Phone[],
    };
    
    recommendedPhones.forEach(phone => {
      // First check if the phone has explicit features
      if (phone.features && phone.features.length > 0) {
        // Add to categories based on features
        phone.features.forEach(feature => {
          if (feature === 'SnapMaster' && !categories.SnapMaster.includes(phone)) {
            categories.SnapMaster.push(phone);
          } else if (feature === 'Enduro' && !categories.Enduro.includes(phone)) {
            categories.Enduro.push(phone);
          } else if (feature === 'PowerPlay' && !categories.PowerPlay.includes(phone)) {
            categories.PowerPlay.push(phone);
          } else if (feature === 'AllRounder' && !categories.AllRounder.includes(phone)) {
            categories.AllRounder.push(phone);
          }
        });
      } else {
        // Fallback to rating-based categorization if no features
        // Use optional chaining and nullish coalescing to handle potentially undefined properties
        const cameraRating = (phone as any)?.camera ?? 0;
        const batteryRating = (phone as any)?.battery ?? 0;
        const performanceRating = (phone as any)?.performance ?? 0;
        
        if (cameraRating >= 8) {
          categories.SnapMaster.push(phone);
        } else if (batteryRating >= 8) {
          categories.Enduro.push(phone);
        } else if (performanceRating >= 8) {
          categories.PowerPlay.push(phone);
        } else {
          categories.AllRounder.push(phone);
        }
      }
    });
    
    return categories;
  }, [recommendedPhones]);

  // Get the current phones for pagination
  const indexOfLastPhone = currentPage * phonesPerPage;
  const indexOfFirstPhone = indexOfLastPhone - phonesPerPage;
  const currentPhones = recommendedPhones.slice(indexOfFirstPhone, indexOfLastPhone);

  // Calculate total pages
  const totalPages = Math.ceil(recommendedPhones.length / phonesPerPage);
  
  // Pagination functions
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="bg-white rounded-3xl p-8 shadow-md">
      <button 
        className="mb-6 text-gray-500"
        onClick={() => setLocation('/find-my-phone/preferences')}
        aria-label="Go back"
      >
        <BackIcon className="h-6 w-6" />
      </button>
      
      <h3 className="font-gloock text-2xl mb-6 text-center">We have found {isLoading ? '...' : recommendedPhones.length} phones for you</h3>
      <p className="text-center text-gray-600 mb-2">You picked</p>
      <p className="text-center font-bold text-lg mb-6">{preference || 'All Categories'}</p>
      <p className="text-center text-gray-600 mb-8">Here are some phones for you! Click on one to see more details.</p>
      
      {/* Phone Recommendations */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="border border-gray-200 rounded-2xl p-4">
              <Skeleton className="w-full h-40 rounded-xl mb-4" />
              <Skeleton className="w-3/4 h-5 mb-2" />
              <Skeleton className="w-1/2 h-4 mb-2" />
              <Skeleton className="w-full h-4 mb-2" />
              <div className="flex justify-between items-center">
                <Skeleton className="w-1/3 h-5" />
                <Skeleton className="w-1/4 h-8 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : recommendedPhones.length > 0 ? (
        <>
          {/* Display by category when no preference is selected */}
          {!preference ? (
            <div className="space-y-8">
              {Object.entries(phonesByCategory).map(([category, phones]) => (
                phones.length > 0 && (
                  <div key={category} className="mb-8">
                    <h4 className="font-gloock text-xl mb-4 pb-2 border-b">{category}</h4>
                    <p className="text-gray-600 mb-4">
                      {category === 'SnapMaster' && 'You prioritize taking great photos and videos'}
                      {category === 'Enduro' && 'You want a phone that lasts all day and then some'}
                      {category === 'PowerPlay' && 'You need top performance for gaming and multitasking'}
                      {category === 'AllRounder' && 'You want balanced performance in all areas'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {phones.map((phone) => (
                        <PhoneCard
                          key={phone.id}
                          phone={phone}
                          onSelect={handlePhoneSelect}
                        />
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>
          ) : (
            // Display paginated results when a preference is selected
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {currentPhones.map((phone) => (
                  <PhoneCard
                    key={phone.id}
                    phone={phone}
                    onSelect={handlePhoneSelect}
                  />
                ))}
              </div>
              
              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                  <Button 
                    variant="outline" 
                    onClick={prevPage} 
                    disabled={currentPage === 1}
                    className="p-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                      <Button
                        key={number}
                        variant={currentPage === number ? "default" : "outline"}
                        onClick={() => paginate(number)}
                        className="h-8 w-8 p-0"
                      >
                        {number}
                      </Button>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    onClick={nextPage} 
                    disabled={currentPage === totalPages}
                    className="p-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-600 mb-4">
            No phones found matching your criteria. Please try adjusting your budget or preferences.
          </p>
          <Button 
            variant="outline" 
            onClick={() => setLocation('/find-my-phone/preferences')}
          >
            Go back and adjust
          </Button>
        </div>
      )}
    </div>
  );
};

export default RecommendationsStep;
