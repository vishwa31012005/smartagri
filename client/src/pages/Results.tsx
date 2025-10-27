import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ResultsDisplay } from '@/components/results/ResultsDisplay';
import { AnalysisResult } from '@/types/disease';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Results() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    // Try to get result from sessionStorage
    const storedResult = sessionStorage.getItem('currentAnalysis');
    if (storedResult) {
      const parsedResult = JSON.parse(storedResult);
      if (parsedResult.id === id) {
        console.log('Loading analysis result from session:', id);
        setResult(parsedResult);
        return;
      }
    }

    // If not found, redirect to analyze page
    console.log('Analysis result not found, redirecting...');
    navigate('/analyze');
  }, [id, navigate]);

  if (!result) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              Loading analysis results...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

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

      <ResultsDisplay result={result} />
    </div>
  );
}