import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeFoodImage } from '../services/aiService.js';
import { calculateNutrition, getOrCreateDish } from '../services/nutritionService.js';
import fs from 'fs';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'food-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

/**
 * POST /api/dishes/analyze
 * Upload image and get nutrition analysis
 */
router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OpenAI API key not configured' });
    }

    const imagePath = req.file.path;
    
    // Analyze image with AI
    const aiAnalysis = await analyzeFoodImage(imagePath);
    
    // Calculate nutrition
    const nutrition = calculateNutrition(aiAnalysis.ingredients);
    
    // Get or create dish in database
    const dish = await getOrCreateDish(
      aiAnalysis.dish,
      aiAnalysis.ingredients,
      aiAnalysis.portion_size_grams
    );
    
    // Clean up uploaded file
    fs.unlinkSync(imagePath);
    
    // Return response
    res.json({
      dish: aiAnalysis.dish,
      confidence: aiAnalysis.confidence || 'medium',
      portion_size_grams: aiAnalysis.portion_size_grams,
      ingredients: nutrition.ingredients,
      total_calories: nutrition.total_calories,
      total_protein: nutrition.total_protein,
      total_carbs: nutrition.total_carbs,
      total_fat: nutrition.total_fat,
      dish_id: dish._id
    });
  } catch (error) {
    console.error('Error analyzing dish:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      error: 'Failed to analyze dish', 
      message: error.message 
    });
  }
});

/**
 * GET /api/dishes
 * Get all dishes
 */
router.get('/', async (req, res) => {
  try {
    const Dish = (await import('../models/Dish.js')).default;
    const dishes = await Dish.find().sort({ name: 1 });
    res.json(dishes);
  } catch (error) {
    console.error('Error fetching dishes:', error);
    res.status(500).json({ error: 'Failed to fetch dishes' });
  }
});

/**
 * GET /api/dishes/:id
 * Get dish by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const Dish = (await import('../models/Dish.js')).default;
    const dish = await Dish.findById(req.params.id);
    
    if (!dish) {
      return res.status(404).json({ error: 'Dish not found' });
    }
    
    res.json(dish);
  } catch (error) {
    console.error('Error fetching dish:', error);
    res.status(500).json({ error: 'Failed to fetch dish' });
  }
});

export default router;

