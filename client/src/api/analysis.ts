import api from './api';
import { AnalysisResult } from '@/types/disease';

// Description: Analyze uploaded image
// Endpoint: POST /api/analysis/analyze
// Request: { image: File }
// Response: { result: AnalysisResult }
export const analyzeImage = async (imageFile: File): Promise<{ result: AnalysisResult }> => {
  console.log('Analyzing image:', imageFile.name);
  
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const diseases = [
        'bacterial_leaf_blight',
        'brown_spot',
        'leaf_blast',
        'leaf_scald',
        'narrow_brown_spot',
        'neck_blast',
        'rice_hispa',
        'sheath_blight',
        'tungro',
        'healthy'
      ];
      
      const diseaseNames = [
        'Bacterial Leaf Blight',
        'Brown Spot',
        'Leaf Blast',
        'Leaf Scald',
        'Narrow Brown Spot',
        'Neck Blast',
        'Rice Hispa',
        'Sheath Blight',
        'Tungro',
        'Healthy Leaf'
      ];
      
      const randomIndex = Math.floor(Math.random() * diseases.length);
      const isHealthy = diseases[randomIndex] === 'healthy';
      
      resolve({
        result: {
          id: `analysis_${Date.now()}`,
          diseaseId: diseases[randomIndex],
          diseaseName: diseaseNames[randomIndex],
          confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
          imageUrl: URL.createObjectURL(imageFile),
          timestamp: new Date().toISOString(),
          isHealthy
        }
      });
    }, 3000); // 3 second delay to simulate processing
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const formData = new FormData();
  //   formData.append('image', imageFile);
  //   return await api.post('/api/analysis/analyze', formData, {
  //     headers: {
  //       'Content-Type': 'multipart/form-data',
  //     },
  //   });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get analysis history
// Endpoint: GET /api/analysis/history
// Request: {}
// Response: { history: AnalysisResult[] }
export const getAnalysisHistory = async (): Promise<{ history: AnalysisResult[] }> => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        history: [
          {
            id: 'analysis_1',
            diseaseId: 'bacterial_leaf_blight',
            diseaseName: 'Bacterial Leaf Blight',
            confidence: 92,
            imageUrl: '/images/sample1.jpg',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            isHealthy: false
          },
          {
            id: 'analysis_2',
            diseaseId: 'healthy',
            diseaseName: 'Healthy Leaf',
            confidence: 98,
            imageUrl: '/images/sample2.jpg',
            timestamp: new Date(Date.now() - 172800000).toISOString(),
            isHealthy: true
          },
          {
            id: 'analysis_3',
            diseaseId: 'brown_spot',
            diseaseName: 'Brown Spot',
            confidence: 87,
            imageUrl: '/images/sample3.jpg',
            timestamp: new Date(Date.now() - 259200000).toISOString(),
            isHealthy: false
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/analysis/history');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Save analysis result
// Endpoint: POST /api/analysis/save
// Request: { analysisId: string }
// Response: { success: boolean, message: string }
export const saveAnalysisResult = async (analysisId: string): Promise<{ success: boolean; message: string }> => {
  console.log('Saving analysis result:', analysisId);
  
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Analysis result saved successfully'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/analysis/save', { analysisId });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};