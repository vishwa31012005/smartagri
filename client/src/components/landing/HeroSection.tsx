import { Button } from '@/components/ui/button';
import { Camera, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-950 dark:via-emerald-950 dark:to-teal-950 p-12 md:p-16 lg:p-20">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-green-100 dark:bg-green-900 rounded-full">
          <span className="text-sm font-semibold text-green-800 dark:text-green-200">
            AI-Powered Disease Detection
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
          Identify Rice Leaf Diseases
          <span className="block text-green-600 dark:text-green-400">Instantly</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Upload or capture a photo of your rice leaf and get instant AI-powered analysis with treatment recommendations
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => navigate('/analyze')}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Camera className="mr-2 h-5 w-5" />
            Analyze Leaf Photo
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('/disease-library')}
            className="px-8 py-6 text-lg rounded-xl border-2 border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-950 transition-all duration-300"
          >
            <Upload className="mr-2 h-5 w-5" />
            View Disease Library
          </Button>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-200 dark:bg-green-800 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-200 dark:bg-teal-800 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
    </div>
  );
}