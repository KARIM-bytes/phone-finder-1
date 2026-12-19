import { Link } from "wouter";
import phoenixLogo from "@assets/Blue_Gradient_Modern_Air_Travel_Instagram_Post__1_-removebg-preview_edited.png";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex flex-col items-center mb-6">
            <div className="bg-white rounded-full p-2 mb-2 inline-block">
              <img 
                src={phoenixLogo} 
                alt="Innov8 Logo" 
                className="h-16 w-auto" 
              />
            </div>
            <span className="text-xl font-gloock">Innov8</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-bold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
              <li><Link href="/about" className="hover:text-gray-300">About</Link></li>
              <li><Link href="/contact" className="hover:text-gray-300">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Social</h4>
            <ul className="space-y-2">
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">Facebook</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">Instagram</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">Youtube</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>info@mysite.com</li>
              <li>Tel: 123-456-7890</li>
              <li>500 Terry Francois St.</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} by Innov8. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
