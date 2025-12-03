import React, { useState } from 'react';
import './App.css';
import ImageUpload from './components/ImageUpload';
import NutritionResults from './components/NutritionResults';
import MealLog from './components/MealLog';

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userId] = useState(() => {
    // Generate or retrieve user ID (in production, use authentication)
    const stored = localStorage.getItem('userId');
    if (stored) return stored;
    const newId = 'user_' + Date.now();
    localStorage.setItem('userId', newId);
    return newId;
  });

  const handleImageUpload = async (file) => {
    setLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/dishes/analyze', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze image');
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred while analyzing the image');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMeal = async () => {
    if (!analysisResult) return;

    try {
      const response = await fetch('/api/meals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          user_id: userId,
          dish_id: analysisResult.dish_id,
          dish_name: analysisResult.dish,
          portion_size_grams: analysisResult.portion_size_grams,
          calories: analysisResult.total_calories,
          protein: analysisResult.total_protein,
          carbs: analysisResult.total_carbs,
          fat: analysisResult.total_fat,
          ingredients: analysisResult.ingredients
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save meal');
      }

      alert('Meal saved to your log!');
    } catch (err) {
      console.error('Error saving meal:', err);
      alert('Failed to save meal. Please try again.');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>AI Food Nutrition Calculator</h1>
          <p className="subtitle">Tunisian Cuisine Analysis</p>
        </div>
      </header>

      <main className="app-main">
        <div className="upload-section">
          <ImageUpload 
            onUpload={handleImageUpload} 
            loading={loading}
          />
          
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              <span>{error}</span>
            </div>
          )}

          {analysisResult && (
            <div className="results-section">
              <NutritionResults result={analysisResult} />
              <button 
                className="save-meal-btn"
                onClick={handleSaveMeal}
              >
                <svg className="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 2C2 1.44772 2.44772 1 3 1H6.58579C6.851 1 7.10536 1.10536 7.29289 1.29289L8.70711 2.70711C8.89464 2.89464 9.149 3 9.41421 3H13C13.5523 3 14 3.44772 14 4V14C14 14.5523 13.5523 15 13 15H3C2.44772 15 2 14.5523 2 14V2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 1V5H11V1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Save to Meal Log
              </button>
            </div>
          )}
        </div>

        <div className="meal-log-section">
          <MealLog userId={userId} />
        </div>
      </main>
    </div>
  );
}

export default App;

