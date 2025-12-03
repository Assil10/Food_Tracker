import React, { useState, useEffect } from 'react';
import './MealLog.css';

function MealLog({ userId }) {
  const [meals, setMeals] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchMeals();
    fetchSummary();
  }, [userId, selectedDate]);

  const fetchMeals = async () => {
    try {
      const response = await fetch(`/api/meals/${userId}?date=${selectedDate}`);
      if (response.ok) {
        const data = await response.json();
        setMeals(data);
      }
    } catch (error) {
      console.error('Error fetching meals:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSummary = async () => {
    try {
      const response = await fetch(`/api/meals/${userId}/summary?date=${selectedDate}`);
      if (response.ok) {
        const data = await response.json();
        setSummary(data);
      }
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const handleDelete = async (mealId) => {
    if (!window.confirm('Are you sure you want to delete this meal?')) {
      return;
    }

    try {
      const response = await fetch(`/api/meals/${mealId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        fetchMeals();
        fetchSummary();
      }
    } catch (error) {
      console.error('Error deleting meal:', error);
      alert('Failed to delete meal');
    }
  };

  if (loading) {
    return <div className="meal-log-loading">Loading meal log...</div>;
  }

  return (
    <div className="meal-log">
      <div className="meal-log-header">
        <h2>Meal Log</h2>
        <svg className="header-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3H21V21H3V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M15 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 9H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 15H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      
      <div className="date-selector">
        <label htmlFor="date-input">Date: </label>
        <input
          id="date-input"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="date-input"
        />
      </div>

      {summary && summary.meal_count > 0 && (
        <div className="daily-summary">
          <h3>Daily Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-value">{summary.total_calories}</span>
              <span className="summary-label">Calories</span>
            </div>
            <div className="summary-item">
              <span className="summary-value">{summary.total_protein.toFixed(1)}g</span>
              <span className="summary-label">Protein</span>
            </div>
            <div className="summary-item">
              <span className="summary-value">{summary.total_carbs.toFixed(1)}g</span>
              <span className="summary-label">Carbs</span>
            </div>
            <div className="summary-item">
              <span className="summary-value">{summary.total_fat.toFixed(1)}g</span>
              <span className="summary-label">Fat</span>
            </div>
          </div>
        </div>
      )}

      <div className="meals-list">
        <h3>Meals ({meals.length})</h3>
        {meals.length === 0 ? (
          <div className="no-meals">
            <p>No meals logged for this date.</p>
            <p className="hint">Upload and analyze a dish to save it to your log!</p>
          </div>
        ) : (
          meals.map((meal) => (
            <div key={meal._id} className="meal-item">
              <div className="meal-header">
                <h4>{meal.dish_name}</h4>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(meal._id)}
                  title="Delete meal"
                >
                  ×
                </button>
              </div>
              <div className="meal-info">
                <span>{meal.portion_size_grams}g</span>
                <span>{meal.calories} cal</span>
                <span>P: {meal.protein}g</span>
                <span>C: {meal.carbs}g</span>
                <span>F: {meal.fat}g</span>
              </div>
              <div className="meal-time">
                {new Date(meal.date).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MealLog;

