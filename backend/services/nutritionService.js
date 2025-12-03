import Dish from '../models/Dish.js';

// Nutrition database for common ingredients in Tunisian cuisine
const nutritionDatabase = {
  'couscous': { calories_per_100g: 112, protein: 3.8, carbs: 23, fat: 0.2 },
  'semolina': { calories_per_100g: 112, protein: 3.8, carbs: 23, fat: 0.2 },
  'chicken': { calories_per_100g: 239, protein: 27, carbs: 0, fat: 14 },
  'beef': { calories_per_100g: 250, protein: 26, carbs: 0, fat: 17 },
  'lamb': { calories_per_100g: 294, protein: 25, carbs: 0, fat: 21 },
  'fish': { calories_per_100g: 206, protein: 22, carbs: 0, fat: 12 },
  'vegetables': { calories_per_100g: 25, protein: 1, carbs: 5, fat: 0.2 },
  'tomatoes': { calories_per_100g: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
  'onions': { calories_per_100g: 40, protein: 1.1, carbs: 9.3, fat: 0.1 },
  'peppers': { calories_per_100g: 31, protein: 1, carbs: 7, fat: 0.3 },
  'carrots': { calories_per_100g: 41, protein: 0.9, carbs: 10, fat: 0.2 },
  'zucchini': { calories_per_100g: 17, protein: 1.2, carbs: 3.4, fat: 0.2 },
  'potatoes': { calories_per_100g: 77, protein: 2, carbs: 17, fat: 0.1 },
  'chickpeas': { calories_per_100g: 164, protein: 8.9, carbs: 27, fat: 2.6 },
  'beans': { calories_per_100g: 127, protein: 8.2, carbs: 22.8, fat: 0.5 },
  'olive oil': { calories_per_100g: 884, protein: 0, carbs: 0, fat: 100 },
  'vegetable oil': { calories_per_100g: 884, protein: 0, carbs: 0, fat: 100 },
  'harissa': { calories_per_100g: 100, protein: 2, carbs: 20, fat: 1 },
  'eggs': { calories_per_100g: 155, protein: 13, carbs: 1.1, fat: 11 },
  'tuna': { calories_per_100g: 184, protein: 30, carbs: 0, fat: 6 },
  'bread': { calories_per_100g: 265, protein: 9, carbs: 49, fat: 3.2 },
  'mloukhiya': { calories_per_100g: 35, protein: 2.5, carbs: 6, fat: 0.5 },
  'spinach': { calories_per_100g: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  'rice': { calories_per_100g: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  'pasta': { calories_per_100g: 131, protein: 5, carbs: 25, fat: 1.1 }
};

/**
 * Get nutrition data for an ingredient
 */
export function getIngredientNutrition(ingredientName) {
  const normalizedName = ingredientName.toLowerCase().trim();
  
  // Try exact match first
  if (nutritionDatabase[normalizedName]) {
    return nutritionDatabase[normalizedName];
  }
  
  // Try partial match
  for (const [key, value] of Object.entries(nutritionDatabase)) {
    if (normalizedName.includes(key) || key.includes(normalizedName)) {
      return value;
    }
  }
  
  // Default fallback for unknown ingredients
  return { calories_per_100g: 50, protein: 2, carbs: 8, fat: 1 };
}

/**
 * Calculate nutrition for ingredients
 */
export function calculateNutrition(ingredients) {
  const calculatedIngredients = ingredients.map(ing => {
    const nutrition = getIngredientNutrition(ing.name);
    const grams = ing.estimated_grams || ing.grams || 100;
    
    return {
      name: ing.name,
      grams: grams,
      calories: Math.round((nutrition.calories_per_100g * grams) / 100),
      protein: Math.round((nutrition.protein * grams) / 100 * 10) / 10,
      carbs: Math.round((nutrition.carbs * grams) / 100 * 10) / 10,
      fat: Math.round((nutrition.fat * grams) / 100 * 10) / 10
    };
  });
  
  const totals = calculatedIngredients.reduce((acc, ing) => {
    acc.calories += ing.calories;
    acc.protein += ing.protein;
    acc.carbs += ing.carbs;
    acc.fat += ing.fat;
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
  
  return {
    ingredients: calculatedIngredients,
    total_calories: Math.round(totals.calories),
    total_protein: Math.round(totals.protein * 10) / 10,
    total_carbs: Math.round(totals.carbs * 10) / 10,
    total_fat: Math.round(totals.fat * 10) / 10
  };
}

/**
 * Get or create dish in database
 */
export async function getOrCreateDish(dishName, ingredients, portionSize) {
  try {
    let dish = await Dish.findOne({ name: dishName });
    
    if (!dish) {
      // Create dish with calculated nutrition
      const nutrition = calculateNutrition(ingredients);
      const dishIngredients = nutrition.ingredients.map(ing => ({
        name: ing.name,
        calories_per_100g: getIngredientNutrition(ing.name).calories_per_100g,
        protein: getIngredientNutrition(ing.name).protein,
        carbs: getIngredientNutrition(ing.name).carbs,
        fat: getIngredientNutrition(ing.name).fat
      }));
      
      dish = new Dish({
        name: dishName,
        ingredients: dishIngredients,
        average_portion_grams: portionSize
      });
      
      await dish.save();
    }
    
    return dish;
  } catch (error) {
    console.error('Error getting/creating dish:', error);
    throw error;
  }
}

