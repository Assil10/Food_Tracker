import express from 'express';
import UserMeal from '../models/UserMeal.js';

const router = express.Router();

/**
 * POST /api/meals
 * Save a meal to user's log
 */
router.post('/', async (req, res) => {
  try {
    const { user_id, dish_id, dish_name, portion_size_grams, calories, protein, carbs, fat, ingredients } = req.body;
    
    if (!user_id || !dish_name || !portion_size_grams) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const meal = new UserMeal({
      user_id,
      dish_id,
      dish_name,
      portion_size_grams,
      calories: calories || 0,
      protein: protein || 0,
      carbs: carbs || 0,
      fat: fat || 0,
      ingredients: ingredients || []
    });
    
    await meal.save();
    res.status(201).json(meal);
  } catch (error) {
    console.error('Error saving meal:', error);
    res.status(500).json({ error: 'Failed to save meal' });
  }
});

/**
 * GET /api/meals/:user_id
 * Get all meals for a user
 */
router.get('/:user_id', async (req, res) => {
  try {
    const { date } = req.query;
    const query = { user_id: req.params.user_id };
    
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }
    
    const meals = await UserMeal.find(query).sort({ date: -1 });
    res.json(meals);
  } catch (error) {
    console.error('Error fetching meals:', error);
    res.status(500).json({ error: 'Failed to fetch meals' });
  }
});

/**
 * GET /api/meals/:user_id/summary
 * Get daily nutrition summary for a user
 */
router.get('/:user_id/summary', async (req, res) => {
  try {
    const { date } = req.query;
    const query = { user_id: req.params.user_id };
    
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    } else {
      // Default to today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      query.date = { $gte: today, $lt: tomorrow };
    }
    
    const meals = await UserMeal.find(query);
    
    const summary = meals.reduce((acc, meal) => {
      acc.total_calories += meal.calories || 0;
      acc.total_protein += meal.protein || 0;
      acc.total_carbs += meal.carbs || 0;
      acc.total_fat += meal.fat || 0;
      acc.meal_count += 1;
      return acc;
    }, {
      total_calories: 0,
      total_protein: 0,
      total_carbs: 0,
      total_fat: 0,
      meal_count: 0
    });
    
    res.json(summary);
  } catch (error) {
    console.error('Error fetching summary:', error);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

/**
 * DELETE /api/meals/:id
 * Delete a meal
 */
router.delete('/:id', async (req, res) => {
  try {
    const meal = await UserMeal.findByIdAndDelete(req.params.id);
    
    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }
    
    res.json({ message: 'Meal deleted successfully' });
  } catch (error) {
    console.error('Error deleting meal:', error);
    res.status(500).json({ error: 'Failed to delete meal' });
  }
});

export default router;

