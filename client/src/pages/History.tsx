import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getAnalysisHistory } from '@/api/analysis';
import { AnalysisResult } from '@/types/disease';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export function History() {
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'diseases' | 'healthy'>('all');
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        console.log('Fetching analysis history...');
        const response = await getAnalysisHistory();
        setHistory(response.history);
        console.log('History loaded:', response.history.length, 'items');
      } catch (error) {
        console.error('Error fetching history:', error);
        toast({
          title: 'Error',
          description: error instanceof Error ? error.message : 'Failed to load history',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [toast]);

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'diseases') return !item.isHealthy;
    if (filter === 'healthy') return item.isHealthy;
    return true;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Analysis History
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            View your past rice leaf analyses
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

      {/* Filter Buttons */}
      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          All Results
        </Button>
        <Button
          variant={filter === 'diseases' ? 'default' : 'outline'}
          onClick={() => setFilter('diseases')}
          className={filter === 'diseases' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          Diseases Only
        </Button>
        <Button
          variant={filter === 'healthy' ? 'default' : 'outline'}
          onClick={() => setFilter('healthy')}
          className={filter === 'healthy' ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          Healthy Only
        </Button>
      </div>

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Analysis History
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Start analyzing rice leaves to build your history
            </p>
            <Button
              onClick={() => navigate('/analyze')}
              className="bg-green-600 hover:bg-green-700"
            >
              Analyze Your First Leaf
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((item) => (
            <Card
              key={item.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-green-500"
              onClick={() => {
                sessionStorage.setItem('currentAnalysis', JSON.stringify(item));
                navigate(`/results/${item.id}`);
              }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <img
                    src={item.imageUrl}
                    alt="Analyzed leaf"
                    className="w-24 h-24 object-cover rounded-lg shadow"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {item.diseaseName}
                      </h3>
                      <Badge className={item.isHealthy ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}>
                        {item.isHealthy ? 'Healthy' : 'Disease'}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(item.timestamp).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        {item.confidence}% confidence
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}