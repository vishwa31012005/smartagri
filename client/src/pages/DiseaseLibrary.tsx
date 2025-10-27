import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getDiseases, getDiseaseById } from '@/api/diseases';
import { Disease } from '@/types/disease';
import { ArrowLeft, AlertCircle, Leaf, AlertTriangle, Clock } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export function DiseaseLibrary() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [diseases, setDiseases] = useState<Disease[]>([]);
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiseases = async () => {
      try {
        console.log('Fetching all diseases...');
        const response = await getDiseases();
        setDiseases(response.diseases);
        console.log('Diseases loaded:', response.diseases.length);

        if (id) {
          const diseaseResponse = await getDiseaseById(id);
          setSelectedDisease(diseaseResponse.disease);
          console.log('Selected disease:', diseaseResponse.disease.name);
        }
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
  }, [id, toast]);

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
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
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

  if (selectedDisease) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/disease-library')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Library
          </Button>
        </div>

        <Card className="border-2">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow">
                  {selectedDisease.id === 'healthy' ? (
                    <Leaf className="h-8 w-8 text-green-600" />
                  ) : (
                    <AlertCircle className="h-8 w-8 text-red-600" />
                  )}
                </div>
                <div>
                  <CardTitle className="text-3xl text-gray-900 dark:text-white">
                    {selectedDisease.name}
                  </CardTitle>
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic mt-1">
                    {selectedDisease.scientificName}
                  </p>
                </div>
              </div>
              <Badge className={getSeverityColor(selectedDisease.severity)} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                {selectedDisease.severity}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Description</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                {selectedDisease.description}
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="symptoms">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    Symptoms
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                    {selectedDisease.symptoms.map((symptom, index) => (
                      <li key={index}>{symptom}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="causes">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-blue-500" />
                    Causes
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                    {selectedDisease.causes.map((cause, index) => (
                      <li key={index}>{cause}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="treatment">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-green-500" />
                    Treatment
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ol className="space-y-3">
                    {selectedDisease.treatment.map((step, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </span>
                        <span className="text-gray-600 dark:text-gray-300 pt-1">{step}</span>
                      </li>
                    ))}
                  </ol>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="prevention">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-purple-500" />
                    Prevention
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                    {selectedDisease.prevention.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold text-blue-800 dark:text-blue-200">
                  Expected Recovery Time
                </h4>
              </div>
              <p className="text-blue-700 dark:text-blue-300">{selectedDisease.recoveryTime}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Disease Library
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Complete information about all detectable rice leaf conditions
          </p>
        </div>
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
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
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
                {disease.description}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                {disease.scientificName}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}