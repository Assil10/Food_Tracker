# 🚀 Quick Start Guide

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js installed (v18 or higher)
- ✅ MongoDB running (local or cloud)
- ✅ OpenAI API key

## Step 1: Set Up Environment Variables

1. Navigate to the `backend` folder
2. Copy `.env.example` to `.env` (or `env.example` if `.env.example` doesn't exist)
3. Open `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

## Step 2: Start MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running
- Default connection: `mongodb://localhost:27017/tunisian_food_nutrition`

**Option B: MongoDB Atlas (Cloud)**
- Update `MONGODB_URI` in `.env` with your Atlas connection string

## Step 3: Start the Backend Server

Open a terminal and run:
```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000`

## Step 4: Start the Frontend Server

Open a **new terminal** and run:
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

## Step 5: Use the Application

1. Open your browser and go to `http://localhost:3000`
2. Upload a photo of a Tunisian dish
3. Wait for AI analysis
4. View nutrition breakdown
5. Save to meal log if desired

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod` (if local)
- Check your `MONGODB_URI` in `.env`

### OpenAI API Error
- Verify your API key is correct in `.env`
- Make sure you have credits in your OpenAI account

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Vite will automatically use the next available port

## Need Help?

Check the main `README.md` for more detailed information.

