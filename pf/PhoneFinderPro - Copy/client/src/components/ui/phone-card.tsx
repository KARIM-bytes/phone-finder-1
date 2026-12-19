import { Phone } from "@/context/PhoneFinderContext";
import { StarRating } from "@/components/icons";
import { Button } from "@/components/ui/button";

type PhoneCardProps = {
  phone: Phone;
  onSelect: (phone: Phone) => void;
};

const PhoneCard = ({ phone, onSelect }: PhoneCardProps) => {
  const { name, price, rating, storage, ram, image } = phone;

  // Generate full star ratings
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < 5; i++) {
      stars.push(
        <StarRating 
          key={i} 
          className="h-4 w-4" 
          filled={i < fullStars} 
        />
      );
    }
    
    return stars;
  };

  return (
    <div className="border border-gray-200 rounded-2xl pb-4 hover:border-primary transition duration-300 cursor-pointer">
      <div className="w-full h-40 p-4 flex items-center justify-center">
        <img 
          src={image} 
          alt={name} 
          className="h-full object-contain" 
        />
      </div>
      <div className="px-4">
        <h4 className="font-medium">{name}</h4>
        <div className="flex items-center mb-1">
          <span className="text-sm">{storage} | {ram}</span>
        </div>
        <div className="flex items-center mb-2">
          <div className="flex text-amber-400">
            {renderStars()}
          </div>
          <span className="ml-1 text-sm text-gray-500">{rating.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="font-bold">₹{price.toLocaleString('en-IN')}</div>
          <Button 
            variant="secondary" 
            size="sm" 
            className="rounded-full"
            onClick={() => onSelect(phone)}
          >
            Select
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PhoneCard;
