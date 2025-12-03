# AI Food Nutrition Calculator for Tunisian Dishes

A full-stack web application that uses AI to analyze photos of Tunisian dishes, detect ingredients, estimate portion sizes, and calculate nutritional information (calories, protein, carbs, fat).

## Features

- **Image Upload**: Upload photos of Tunisian dishes via drag-and-drop or file selection
- **AI-Powered Analysis**: Uses OpenAI GPT-4 Vision to detect dishes and ingredients
- **Nutrition Calculation**: Automatically calculates calories and macronutrients
- **Meal Logging**: Save meals to a daily log with nutrition tracking
- **Modern UI**: Professional, responsive interface with clean design

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI GPT-4 Vision API
- **File Upload**: Multer

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- OpenAI API key

## Installation

### 1. Clone the repository

```bash
cd dish_tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tunisian_food_nutrition
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system. If using a local instance:

```bash
mongod
```

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### POST `/api/dishes/analyze`
Upload an image and get nutrition analysis.

**Request**: Multipart form data with `image` field

**Response**:
```json
{
  "dish": "Couscous",
  "confidence": "high",
  "portion_size_grams": 400,
  "ingredients": [
    {
      "name": "couscous",
      "grams": 250,
      "calories": 280,
      "protein": 9.5,
      "carbs": 57.5,
      "fat": 0.5
    }
  ],
  "total_calories": 687,
  "total_protein": 39.5,
  "total_carbs": 75.5,
  "total_fat": 25,
  "dish_id": "..."
}
```

### POST `/api/meals`
Save a meal to the user's log.

### GET `/api/meals/:user_id`
Get all meals for a user (optionally filtered by date).

### GET `/api/meals/:user_id/summary`
Get daily nutrition summary for a user.

### DELETE `/api/meals/:id`
Delete a meal from the log.

## Project Structure

```
dish_tracker/
├── backend/
│   ├── models/
│   │   ├── Dish.js
│   │   └── UserMeal.js
│   ├── routes/
│   │   ├── dishRoutes.js
│   │   └── mealRoutes.js
│   ├── services/
│   │   ├── aiService.js
│   │   └── nutritionService.js
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ImageUpload.jsx
│   │   │   ├── NutritionResults.jsx
│   │   │   └── MealLog.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Supported Tunisian Dishes

The AI can detect and analyze various Tunisian dishes including:
- Couscous
- Lablebi
- Mloukhiya
- Brik
- Tajine
- Chakchouka
- Ojja
- Kamounia
- And more...

## Notes

- The app uses OpenAI GPT-4 Vision API which requires an API key and may incur costs
- Image uploads are temporarily stored and deleted after processing
- The nutrition database includes common ingredients found in Tunisian cuisine
- Portion size estimation is AI-based and may vary in accuracy

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Author

Assil10

