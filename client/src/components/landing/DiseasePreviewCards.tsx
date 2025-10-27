import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getDiseases } from '@/api/diseases';
import { Disease } from '@/types/disease';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Leaf } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export function DiseasePreviewCards() {
  const [diseases, setDiseases] = useState<Disease[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchDiseases = async () => {
      try {
        console.log('Fetching diseases for preview...');
        const response = await getDiseases();
        setDiseases(response.diseases.slice(0, 6)); // Show first 6 diseases
        console.log('Diseases loaded:', response.diseases.length);
      } catch (error) {
        console.error('Error fetching diseases:', error);
        toast({
          title: 'Error',
          description: 'Failed to load disease information',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDiseases();
  }, [toast]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Severe':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Mild':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Detectable Diseases
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Detectable Diseases
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Our AI can identify 10 different rice leaf conditions
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {diseases.map((disease) => (
          <Card
            key={disease.id}
            className="cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-2 hover:border-green-500"
            onClick={() => navigate(`/disease-library/${disease.id}`)}
          >
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  {disease.id === 'healthy' ? (
                    <Leaf className="h-6 w-6 text-green-600 dark:text-green-300" />
                  ) : (
                    <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-300" />
                  )}
                </div>
                <Badge className={getSeverityColor(disease.severity)}>
                  {disease.severity}
                </Badge>
              </div>
              <CardTitle className="text-xl text-gray-900 dark:text-white">
                {disease.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                {disease.description}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                {disease.scientificName}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-8">
        <button
          onClick={() => navigate('/disease-library')}
          className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-semibold text-lg hover:underline transition-all"
        >
          View All Diseases →
        </button>
      </div>
    </div>
  );
}