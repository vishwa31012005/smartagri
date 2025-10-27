import { ImageUpload } from '@/components/analyze/ImageUpload';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function Analyze() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </div>
      
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Analyze Rice Leaf
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Upload or capture a photo to get instant disease detection
        </p>
      </div>

      <ImageUpload />
    </div>
  );
}