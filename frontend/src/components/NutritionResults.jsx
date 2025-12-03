import React from 'react';
import './NutritionResults.css';

function NutritionResults({ result }) {
  if (!result) return null;

  return (
    <div className="nutrition-results">
      <div className="dish-header">
        <h2>{result.dish}</h2>
        <span className={`confidence-badge ${result.confidence}`}>
          {result.confidence || 'medium'} confidence
        </span>
      </div>

      <div className="portion-info">
        <p>Estimated portion size: <strong>{result.portion_size_grams}g</strong></p>
      </div>

      <div className="nutrition-summary">
        <h3>Nutrition Summary</h3>
        <div className="macros-grid">
          <div className="macro-card calories">
            <div className="macro-value">{result.total_calories}</div>
            <div className="macro-label">Calories</div>
          </div>
          <div className="macro-card protein">
            <div className="macro-value">{result.total_protein}g</div>
            <div className="macro-label">Protein</div>
          </div>
          <div className="macro-card carbs">
            <div className="macro-value">{result.total_carbs}g</div>
            <div className="macro-label">Carbs</div>
          </div>
          <div className="macro-card fat">
            <div className="macro-value">{result.total_fat}g</div>
            <div className="macro-label">Fat</div>
          </div>
        </div>
      </div>

      <div className="ingredients-section">
        <h3>Ingredients Breakdown</h3>
        <div className="ingredients-list">
          {result.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-item">
              <div className="ingredient-header">
                <span className="ingredient-name">{ingredient.name}</span>
                <span className="ingredient-grams">{ingredient.grams}g</span>
              </div>
              <div className="ingredient-nutrition">
                <span>{ingredient.calories} cal</span>
                <span>P: {ingredient.protein}g</span>
                <span>C: {ingredient.carbs}g</span>
                <span>F: {ingredient.fat}g</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NutritionResults;

