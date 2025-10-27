import { Camera, Cpu, FileText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const steps = [
  {
    icon: Camera,
    title: 'Upload or Capture',
    description: 'Take a photo of the rice leaf or upload an existing image from your device',
    color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
  },
  {
    icon: Cpu,
    title: 'AI Analysis',
    description: 'Our advanced AI model analyzes the image in seconds to detect diseases',
    color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300'
  },
  {
    icon: FileText,
    title: 'Get Results',
    description: 'Receive disease identification with confidence score and treatment recommendations',
    color: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300'
  }
];

export function HowItWorks() {
  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          How It Works
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Get accurate disease detection in three simple steps
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <Card
            key={index}
            className="relative overflow-hidden border-2 hover:border-green-500 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2"
          >
            <CardContent className="p-8">
              <div className="flex flex-col items-center text-center">
                <div className={`${step.color} p-4 rounded-2xl mb-6 transform transition-transform duration-300 hover:scale-110`}>
                  <step.icon className="h-8 w-8" />
                </div>
                
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <span className="text-sm font-bold text-green-600 dark:text-green-300">
                    {index + 1}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}