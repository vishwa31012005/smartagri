import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, CheckCircle, Camera, Save, Share2, Clock, AlertTriangle } from 'lucide-react';
import { AnalysisResult, Disease } from '@/types/disease';
import { getDiseaseById } from '@/api/diseases';
import { saveAnalysisResult } from '@/api/analysis';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/useToast';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  const [disease, setDisease] = useState<Disease | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchDiseaseInfo = async () => {
      try {
        console.log('Fetching disease info for:', result.diseaseId);
        const response = await getDiseaseById(result.diseaseId);
        setDisease(response.disease);
        console.log('Disease info loaded:', response.disease.name);
      } catch (error) {
        console.error('Error fetching disease info:', error);
        toast({
          title: 'Error',
          description: 'Failed to load disease information',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDiseaseInfo();
  }, [result.diseaseId, toast]);

  const handleSave = async () => {
    try {
      console.log('Saving analysis result:', result.id);
      await saveAnalysisResult(result.id);
      toast({
        title: 'Success',
        description: 'Analysis result saved to history'
      });
    } catch (error) {
      console.error('Error saving result:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save result',
        variant: 'destructive'
      });
    }
  };

  const handleShare = () => {
    const shareText = `Rice Leaf Analysis: ${result.diseaseName} (${result.confidence}% confidence)`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Rice Leaf Analysis Result',
        text: shareText,
        url: window.location.href
      }).catch(err => console.log('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      toast({
        title: 'Link Copied',
        description: 'Result link copied to clipboard'
      });
    }
  };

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
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="animate-pulse">
          <CardHeader>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!disease) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Failed to load disease information
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Status Banner */}
      <Card className={`border-2 ${result.isHealthy ? 'border-green-500 bg-green-50 dark:bg-green-950' : 'border-red-500 bg-red-50 dark:bg-red-950'}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {result.isHealthy ? (
                <CheckCircle className="h-12 w-12 text-green-600" />
              ) : (
                <AlertCircle className="h-12 w-12 text-red-600" />
              )}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {result.isHealthy ? '✅ Healthy Leaf' : '⚠️ Disease Detected'}
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Analysis completed on {new Date(result.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
            <Badge className={getSeverityColor(disease.severity)} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
              {disease.severity}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Disease Identification */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Disease Identification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img
                src={result.imageUrl}
                alt="Analyzed leaf"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {disease.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-4">
                  {disease.scientificName}
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  {disease.description}
                </p>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Confidence Score
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    {result.confidence}%
                  </span>
                </div>
                <Progress value={result.confidence} className="h-3" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Disease Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">About This Disease</CardTitle>
        </CardHeader>
        <CardContent>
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
                  {disease.symptoms.map((symptom, index) => (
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
                  {disease.causes.map((cause, index) => (
                    <li key={index}>{cause}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Treatment Recommendations */}
      {!result.isHealthy && (
        <Card className="border-2 border-green-500">
          <CardHeader className="bg-green-50 dark:bg-green-950">
            <CardTitle className="text-2xl text-green-800 dark:text-green-200">
              Recommended Treatment
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div>
              <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">
                Treatment Steps:
              </h4>
              <ol className="space-y-3">
                {disease.treatment.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <span className="text-gray-600 dark:text-gray-300 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold text-blue-800 dark:text-blue-200">
                  Expected Recovery Time
                </h4>
              </div>
              <p className="text-blue-700 dark:text-blue-300">{disease.recoveryTime}</p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">
                Prevention Tips:
              </h4>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                {disease.prevention.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          onClick={() => navigate('/analyze')}
          className="bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
        >
          <Camera className="mr-2 h-5 w-5" />
          Analyze Another Leaf
        </Button>
        
        <Button
          onClick={handleSave}
          variant="outline"
          className="py-6 text-lg"
        >
          <Save className="mr-2 h-5 w-5" />
          Save Result
        </Button>
        
        <Button
          onClick={handleShare}
          variant="outline"
          className="py-6 text-lg"
        >
          <Share2 className="mr-2 h-5 w-5" />
          Share Result
        </Button>
      </div>

      {/* Disclaimer */}
      <Card className="bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800">
        <CardContent className="p-4">
          <p className="text-sm text-yellow-800 dark:text-yellow-200 text-center">
            ⚠️ This tool provides guidance only. For serious infestations or uncertain diagnoses, please consult agricultural experts or extension services.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}