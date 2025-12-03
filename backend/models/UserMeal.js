import mongoose from 'mongoose';

const userMealSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  dish_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Dish', required: true },
  dish_name: { type: String, required: true },
  portion_size_grams: { type: Number, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fat: { type: Number, required: true },
  ingredients: [{
    name: String,
    grams: Number,
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number
  }],
  date: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.model('UserMeal', userMealSchema);

