import OpenAI from 'openai';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Analyze food image using OpenAI Vision API
 * @param {string} imagePath - Path to the uploaded image
 * @returns {Promise<Object>} Analysis result with dish name, ingredients, and portion size
 */
export async function analyzeFoodImage(imagePath) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an expert in Tunisian cuisine. Analyze food images and identify:
1. The dish name (common Tunisian dishes: couscous, lablebi, mloukhiya, brik, tajine, chakchouka, ojja, kamounia, etc.)
2. Main ingredients visible in the dish
3. Estimated portion size in grams

Return a JSON object with this structure:
{
  "dish": "dish_name",
  "ingredients": [
    {"name": "ingredient_name", "estimated_grams": number}
  ],
  "portion_size_grams": number,
  "confidence": "high|medium|low"
}`
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this Tunisian dish image. Identify the dish name, main ingredients, and estimate the portion size in grams. Return only valid JSON."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${fs.readFileSync(imagePath, 'base64')}`
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    const analysis = JSON.parse(content);
    
    return analysis;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}

/**
 * Alternative method using base64 encoding
 */
export async function analyzeFoodImageBase64(base64Image) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an expert in Tunisian cuisine. Analyze food images and identify:
1. The dish name (common Tunisian dishes: couscous, lablebi, mloukhiya, brik, tajine, chakchouka, ojja, kamounia, etc.)
2. Main ingredients visible in the dish
3. Estimated portion size in grams

Return a JSON object with this structure:
{
  "dish": "dish_name",
  "ingredients": [
    {"name": "ingredient_name", "estimated_grams": number}
  ],
  "portion_size_grams": number,
  "confidence": "high|medium|low"
}`
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this Tunisian dish image. Identify the dish name, main ingredients, and estimate the portion size in grams. Return only valid JSON."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    const analysis = JSON.parse(content);
    
    return analysis;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}

