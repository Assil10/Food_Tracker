import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  calories_per_100g: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fat: { type: Number, required: true }
});

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  ingredients: [ingredientSchema],
  average_portion_grams: { type: Number, required: true },
  description: { type: String }
}, {
  timestamps: true
});

export default mongoose.model('Dish', dishSchema);

