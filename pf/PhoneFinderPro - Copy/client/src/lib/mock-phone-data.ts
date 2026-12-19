import { Phone } from "../context/PhoneFinderContext";

// Extended Phone interface with additional properties for categorization
type ExtendedPhone = Phone & {
  camera?: number;
  battery?: number;
  performance?: number;
}

// Mock phone data for frontend development
export const mockPhoneData: ExtendedPhone[] = [
  // SnapMaster ₹15000 category
  {
    id: 1,
    name: "Infinix Note40X",
    price: 15000,
    rating: 4.1,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 6080",
    rearCamera: "108MP + 2MP + 2MP",
    frontCamera: "16MP",
    cameraSensor: "Samsung HM6",
    displayType: "AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.78 inches",
    image: "https://cdn.pixabay.com/photo/2018/05/01/13/04/phone-3365775_960_720.jpg",
    features: ["SnapMaster"],
    camera: 8.5,
    battery: 7.2,
    performance: 7.0
  },
  {
    id: 2,
    name: "Redmi 13",
    price: 14999,
    rating: 4.2,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Helio G99-Ultra",
    rearCamera: "108MP + 8MP + 2MP",
    frontCamera: "13MP",
    cameraSensor: "Samsung ISOCELL HM6",
    displayType: "LCD",
    batteryCapacity: "5000mAh",
    displaySize: "6.79 inches",
    image: "https://cdn.pixabay.com/photo/2016/03/27/19/43/smartphone-1283938_960_720.jpg",
    features: ["SnapMaster"]
  },
  {
    id: 3,
    name: "iQOO Z9X",
    price: 13999,
    rating: 4.3,
    storage: "128GB",
    ram: "6GB",
    processor: "Snapdragon 6 Gen 1",
    rearCamera: "50MP + 2MP",
    frontCamera: "8MP",
    cameraSensor: "Samsung ISOCELL JN1",
    displayType: "LCD",
    batteryCapacity: "6000mAh",
    displaySize: "6.72 inches",
    image: "https://cdn.pixabay.com/photo/2020/01/04/19/41/iqoo-neo-4741104_960_720.jpg",
    features: ["SnapMaster", "AllRounder"]
  },
  {
    id: 4,
    name: "Moto G64",
    price: 14999,
    rating: 4.0,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 7025",
    rearCamera: "50MP + 8MP",
    frontCamera: "16MP",
    cameraSensor: "OmniVision OV50D",
    displayType: "LCD",
    batteryCapacity: "6000mAh",
    displaySize: "6.5 inches",
    image: "https://cdn.pixabay.com/photo/2017/04/03/15/52/mobile-phone-2198770_960_720.jpg",
    features: ["SnapMaster", "AllRounder"]
  },

  // SnapMaster ₹20000 category
  {
    id: 5,
    name: "iQOO Z6",
    price: 19999,
    rating: 4.4,
    storage: "128GB",
    ram: "8GB",
    processor: "Snapdragon 778G",
    rearCamera: "64MP + 8MP + 2MP",
    frontCamera: "16MP",
    cameraSensor: "Samsung GW3",
    displayType: "AMOLED",
    batteryCapacity: "4500mAh",
    displaySize: "6.44 inches",
    image: "https://cdn.pixabay.com/photo/2016/11/29/12/30/phone-1869510_960_720.jpg",
    features: ["SnapMaster"]
  },
  {
    id: 6,
    name: "Vivo V27",
    price: 19990,
    rating: 4.3,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 7200",
    rearCamera: "50MP + 8MP + 2MP",
    frontCamera: "50MP",
    cameraSensor: "Sony IMX766V",
    displayType: "AMOLED",
    batteryCapacity: "4600mAh",
    displaySize: "6.78 inches",
    image: "https://cdn.pixabay.com/photo/2023/03/04/11/05/ai-generated-7829476_960_720.jpg",
    features: ["SnapMaster"]
  },
  {
    id: 7,
    name: "Realme 12 Plus",
    price: 19999,
    rating: 4.4,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 7050",
    rearCamera: "50MP + 8MP + 2MP",
    frontCamera: "16MP",
    cameraSensor: "Sony IMX882",
    displayType: "AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.7 inches",
    image: "https://cdn.pixabay.com/photo/2016/11/10/16/18/android-1814600_960_720.jpg",
    features: ["SnapMaster"]
  },
  {
    id: 8,
    name: "Samsung Galaxy M35",
    price: 19999,
    rating: 4.2,
    storage: "128GB",
    ram: "8GB",
    processor: "Exynos 1380",
    rearCamera: "50MP + 8MP + 5MP",
    frontCamera: "13MP",
    cameraSensor: "Samsung ISOCELL JN1",
    displayType: "Super AMOLED",
    batteryCapacity: "6000mAh",
    displaySize: "6.6 inches",
    image: "https://cdn.pixabay.com/photo/2018/12/22/03/27/smart-phone-3889952_960_720.jpg",
    features: ["SnapMaster", "AllRounder"]
  },

  // PowerPlay ₹15000 category
  {
    id: 9,
    name: "iQOO Z9X",
    price: 14999,
    rating: 4.3,
    storage: "128GB",
    ram: "8GB",
    processor: "Snapdragon 6 Gen 1",
    rearCamera: "50MP + 2MP",
    frontCamera: "8MP",
    cameraSensor: "Samsung ISOCELL JN1",
    displayType: "LCD",
    batteryCapacity: "6000mAh",
    displaySize: "6.72 inches",
    image: "https://cdn.pixabay.com/photo/2020/01/04/19/41/iqoo-neo-4741104_960_720.jpg",
    features: ["PowerPlay", "AllRounder"],
    camera: 7.2,
    battery: 7.8,
    performance: 8.5
  },
  {
    id: 10,
    name: "Vivo T3x",
    price: 14999,
    rating: 4.2,
    storage: "128GB",
    ram: "8GB",
    processor: "Snapdragon 6 Gen 1",
    rearCamera: "50MP + 2MP",
    frontCamera: "8MP",
    cameraSensor: "OmniVision OV50D",
    displayType: "LCD",
    batteryCapacity: "6000mAh",
    displaySize: "6.72 inches",
    image: "https://cdn.pixabay.com/photo/2017/01/06/13/50/smartphone-1957740_960_720.jpg",
    features: ["PowerPlay"]
  },
  {
    id: 11,
    name: "Realme Narzo 70 Turbo",
    price: 14999,
    rating: 4.3,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 7300",
    rearCamera: "50MP + 2MP",
    frontCamera: "16MP",
    cameraSensor: "Sony IMX882",
    displayType: "AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.67 inches",
    image: "https://cdn.pixabay.com/photo/2020/04/21/10/26/phone-5072551_960_720.jpg",
    features: ["PowerPlay", "AllRounder"]
  },
  {
    id: 12,
    name: "CMF Phone 1",
    price: 13999,
    rating: 4.0,
    storage: "128GB",
    ram: "6GB",
    processor: "MediaTek Dimensity 7300",
    rearCamera: "50MP",
    frontCamera: "16MP",
    cameraSensor: "Samsung ISOCELL GN9",
    displayType: "AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.67 inches",
    image: "https://cdn.pixabay.com/photo/2020/10/21/18/07/smartphone-5673740_960_720.jpg",
    features: ["PowerPlay"]
  },
  
  // PowerPlay ₹20000 category
  {
    id: 13,
    name: "POCO F5",
    price: 19999,
    rating: 4.5,
    storage: "256GB",
    ram: "8GB",
    processor: "Snapdragon 7+ Gen 2",
    rearCamera: "64MP + 8MP + 2MP",
    frontCamera: "16MP",
    cameraSensor: "OmniVision OV64B",
    displayType: "AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.67 inches",
    image: "https://cdn.pixabay.com/photo/2018/01/08/02/34/technology-3068617_960_720.jpg",
    features: ["PowerPlay", "AllRounder"]
  },
  {
    id: 14,
    name: "Moto Edge 50",
    price: 19999,
    rating: 4.3,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 7030",
    rearCamera: "50MP + 13MP + 2MP",
    frontCamera: "32MP",
    cameraSensor: "Sony IMX882",
    displayType: "AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.7 inches",
    image: "https://cdn.pixabay.com/photo/2017/04/03/15/52/mobile-phone-2198770_960_720.jpg",
    features: ["PowerPlay", "AllRounder"]
  },
  {
    id: 15,
    name: "Realme GT Neo 6 SE",
    price: 19999,
    rating: 4.4,
    storage: "128GB",
    ram: "8GB",
    processor: "Snapdragon 7+ Gen 3",
    rearCamera: "50MP + 8MP",
    frontCamera: "16MP",
    cameraSensor: "Sony IMX890",
    displayType: "AMOLED",
    batteryCapacity: "5500mAh",
    displaySize: "6.78 inches",
    image: "https://cdn.pixabay.com/photo/2016/11/10/16/18/android-1814600_960_720.jpg",
    features: ["PowerPlay", "AllRounder"]
  },
  {
    id: 16,
    name: "Samsung Galaxy A55",
    price: 19999,
    rating: 4.2,
    storage: "128GB",
    ram: "8GB",
    processor: "Exynos 1480",
    rearCamera: "50MP + 12MP + 5MP",
    frontCamera: "32MP",
    cameraSensor: "Samsung ISOCELL GN3",
    displayType: "Super AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.6 inches",
    image: "https://cdn.pixabay.com/photo/2018/12/22/03/27/smart-phone-3889952_960_720.jpg",
    features: ["PowerPlay", "AllRounder"]
  },
  
  // Enduro ₹15000 category
  {
    id: 17,
    name: "Moto G64",
    price: 14999,
    rating: 4.0,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 7025",
    rearCamera: "50MP + 8MP",
    frontCamera: "16MP",
    cameraSensor: "OmniVision OV50D",
    displayType: "LCD",
    batteryCapacity: "6000mAh",
    displaySize: "6.5 inches",
    image: "https://cdn.pixabay.com/photo/2017/04/03/15/52/mobile-phone-2198770_960_720.jpg",
    features: ["Enduro", "AllRounder"]
  },
  {
    id: 18,
    name: "Samsung Galaxy M15",
    price: 13999,
    rating: 4.1,
    storage: "128GB",
    ram: "6GB",
    processor: "MediaTek Dimensity 6100+",
    rearCamera: "50MP + 5MP + 2MP",
    frontCamera: "13MP",
    cameraSensor: "Samsung ISOCELL JN1",
    displayType: "Super AMOLED",
    batteryCapacity: "6000mAh",
    displaySize: "6.5 inches",
    image: "https://cdn.pixabay.com/photo/2018/12/22/03/27/smart-phone-3889952_960_720.jpg",
    features: ["Enduro"]
  },
  {
    id: 19,
    name: "Tecno Pova 5 Pro",
    price: 14999,
    rating: 4.0,
    storage: "128GB",
    ram: "8GB",
    processor: "MediaTek Dimensity 6080",
    rearCamera: "50MP + 2MP",
    frontCamera: "16MP",
    cameraSensor: "Samsung ISOCELL JN1",
    displayType: "LCD",
    batteryCapacity: "5000mAh",
    displaySize: "6.78 inches",
    image: "https://cdn.pixabay.com/photo/2018/05/01/13/04/phone-3365775_960_720.jpg",
    features: ["Enduro", "AllRounder"]
  },
  {
    id: 20,
    name: "POCO M6 Pro",
    price: 14999,
    rating: 4.2,
    storage: "128GB",
    ram: "8GB",
    processor: "Snapdragon 4 Gen 2",
    rearCamera: "64MP + 2MP",
    frontCamera: "13MP",
    cameraSensor: "OmniVision OV64B",
    displayType: "LCD",
    batteryCapacity: "5000mAh",
    displaySize: "6.79 inches",
    image: "https://cdn.pixabay.com/photo/2018/11/04/16/38/phone-3794848_960_720.jpg",
    features: ["Enduro"]
  },
  
  // High-end phones
  {
    id: 21,
    name: "Samsung S23 Ultra",
    price: 109999,
    rating: 4.55,
    storage: "256GB",
    ram: "12GB",
    processor: "Snapdragon 8 Gen 2",
    rearCamera: "200MP + 12MP + 10MP + 10MP",
    frontCamera: "12MP",
    cameraSensor: "ISOCELL HP2",
    displayType: "Dynamic AMOLED 2X",
    batteryCapacity: "5000mAh",
    displaySize: "6.8 inches",
    image: "https://cdn.pixabay.com/photo/2017/07/04/08/14/samsung-2470380_960_720.jpg",
    features: ["SnapMaster", "PowerPlay", "AllRounder"]
  },
  {
    id: 22,
    name: "iPhone 15 Pro Max",
    price: 139900,
    rating: 4.7,
    storage: "256GB",
    ram: "8GB",
    processor: "A17 Pro Chip",
    rearCamera: "48MP + 12MP + 12MP",
    frontCamera: "12MP",
    cameraSensor: "Dual-Pixel PDAF",
    displayType: "Super Retina XDR OLED",
    batteryCapacity: "4422mAh",
    displaySize: "6.7 inches",
    image: "https://cdn.pixabay.com/photo/2022/09/19/20/41/smartphone-7466566_960_720.jpg",
    features: ["SnapMaster", "AllRounder"]
  },
  {
    id: 23,
    name: "Google Pixel 8 Pro",
    price: 92999,
    rating: 4.5,
    storage: "128GB",
    ram: "12GB",
    processor: "Google Tensor G3",
    rearCamera: "50MP + 48MP + 48MP",
    frontCamera: "10.5MP",
    cameraSensor: "Octa PD",
    displayType: "LTPO OLED",
    batteryCapacity: "5050mAh",
    displaySize: "6.7 inches",
    image: "https://cdn.pixabay.com/photo/2023/03/15/11/30/pixel-7968858_960_720.jpg",
    features: ["SnapMaster", "AllRounder"]
  },
  {
    id: 24,
    name: "OnePlus 11",
    price: 56999,
    rating: 4.3,
    storage: "128GB",
    ram: "8GB",
    processor: "Snapdragon 8 Gen 2",
    rearCamera: "50MP + 48MP + 32MP",
    frontCamera: "16MP",
    cameraSensor: "Sony IMX890",
    displayType: "LTPO3 Fluid AMOLED",
    batteryCapacity: "5000mAh",
    displaySize: "6.7 inches",
    image: "https://cdn.pixabay.com/photo/2018/01/08/02/34/technology-3068617_960_720.jpg",
    features: ["PowerPlay", "Enduro", "AllRounder"]
  }
];

// Function to filter phones by budget and preference
export const filterPhones = (
  minPrice: number,
  maxPrice: number,
  preference: string | null
): Phone[] => {
  console.log(`Filtering phones with price between ${minPrice} and ${maxPrice}, preference: ${preference || 'none'}`);
  
  // Define the budget ranges
  const budgetRanges = [
    { min: 15000, max: 20000 },
    { min: 20000, max: 25000 },
    { min: 25000, max: 30000 },
    { min: 30000, max: 40000 },
    { min: 40000, max: 50000 },
    { min: 50000, max: 70000 },
    { min: 70000, max: 100000 },
    { min: 100000, max: Number.MAX_SAFE_INTEGER }
  ];
  
  // First filter by price range - strict filtering by the exact range
  let filteredPhones = mockPhoneData.filter(
    (phone) => phone.price >= minPrice && phone.price <= maxPrice
  );
  
  console.log(`Found ${filteredPhones.length} phones in the price range ${minPrice}-${maxPrice}`);
  
  // Create a map to track which phones have been assigned to categories
  // to prevent duplicates across categories
  const assignedPhones = new Map<number, string>();
  
  // Group phones by preference category
  const phonesByCategory: Record<string, Phone[]> = {
    'SnapMaster': [],
    'Enduro': [],
    'PowerPlay': [],
    'AllRounder': []
  };
  
  // First pass: Assign phones based on their primary feature tag
  // This ensures phones go to their most appropriate category first
  filteredPhones.forEach(phone => {
    if (phone.features && phone.features.length > 0) {
      // Find the primary category based on the first feature
      const primaryFeature = phone.features[0];
      if (['SnapMaster', 'Enduro', 'PowerPlay', 'AllRounder'].includes(primaryFeature)) {
        if (!assignedPhones.has(phone.id)) {
          phonesByCategory[primaryFeature].push(phone);
          assignedPhones.set(phone.id, primaryFeature);
        }
      }
    }
  });
  
  // Second pass: Assign remaining phones based on ratings
  filteredPhones.forEach(phone => {
    if (!assignedPhones.has(phone.id)) {
      const cameraRating = (phone as ExtendedPhone)?.camera ?? 0;
      const batteryRating = (phone as ExtendedPhone)?.battery ?? 0;
      const performanceRating = (phone as ExtendedPhone)?.performance ?? 0;
      
      // Determine the best category based on the highest rating
      if (cameraRating >= 8 && cameraRating >= batteryRating && cameraRating >= performanceRating) {
        phonesByCategory['SnapMaster'].push(phone);
        assignedPhones.set(phone.id, 'SnapMaster');
      } else if (batteryRating >= 8 && batteryRating >= cameraRating && batteryRating >= performanceRating) {
        phonesByCategory['Enduro'].push(phone);
        assignedPhones.set(phone.id, 'Enduro');
      } else if (performanceRating >= 8 && performanceRating >= cameraRating && performanceRating >= batteryRating) {
        phonesByCategory['PowerPlay'].push(phone);
        assignedPhones.set(phone.id, 'PowerPlay');
      } else {
        phonesByCategory['AllRounder'].push(phone);
        assignedPhones.set(phone.id, 'AllRounder');
      }
    }
  });
  
  // If we still don't have enough phones in each category, assign remaining phones
  // to categories that need more phones
  const remainingPhones = filteredPhones.filter(phone => !assignedPhones.has(phone.id));
  
  // Sort categories by how many phones they need
  const categoriesNeedingPhones = Object.entries(phonesByCategory)
    .map(([category, phones]) => ({ category, count: phones.length }))
    .sort((a, b) => a.count - b.count);
  
  // Assign remaining phones to categories that need more
  for (const { category } of categoriesNeedingPhones) {
    if (phonesByCategory[category].length < 4) {
      const phonesNeeded = 4 - phonesByCategory[category].length;
      const phonesToAdd = remainingPhones.splice(0, phonesNeeded);
      phonesByCategory[category].push(...phonesToAdd);
      phonesToAdd.forEach(phone => assignedPhones.set(phone.id, category));
    }
    
    if (remainingPhones.length === 0) break;
  }
  
  // Sort each category by rating and limit to 4 phones per category
  Object.keys(phonesByCategory).forEach(category => {
    phonesByCategory[category].sort((a, b) => b.rating - a.rating);
    
    // Ensure exactly 4 phones per category if possible
    if (phonesByCategory[category].length > 4) {
      phonesByCategory[category] = phonesByCategory[category].slice(0, 4);
    }
  });
  
  // If a specific preference is provided, return only phones from that category
  if (preference) {
    // Match preference to category (case insensitive)
    const preferenceKey = preference.toLowerCase();
    const categoryKey = Object.keys(phonesByCategory).find(
      key => key.toLowerCase().includes(preferenceKey)
    );
    
    if (categoryKey && phonesByCategory[categoryKey].length > 0) {
      // Return phones from the preferred category (up to 4)
      const matchingPhones = phonesByCategory[categoryKey];
      console.log(`Returning ${matchingPhones.length} ${preference} phones as recommendations`);
      return matchingPhones;
    }
  }
  
  // If no preference or no matching phones found for the preference,
  // return phones from each category (up to 4 per category)
  const result: Phone[] = [];
  
  Object.keys(phonesByCategory).forEach(category => {
    result.push(...phonesByCategory[category]);
  });
  
  console.log(`Returning ${result.length} phones across all categories as recommendations`);
  return result;
};
