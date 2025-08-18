import fs from "fs";
import path from "path";
import axios from "axios";
import Groq from "groq-sdk";
import { pipeline } from "@xenova/transformers";

// Load environment variables
const TMDB_API_KEY = process.env.TMDB_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Load movie data (with precomputed embeddings)
const movies = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "data", "movies.json"), "utf-8")
);

// Load embedding model (Xenova)
let embeddingModel = null;
let modelLoading = null;
async function ensureModel() {
  if (!embeddingModel) {
    if (!modelLoading) {
      modelLoading = pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2").then(
        (model) => {
          embeddingModel = model;
        }
      );
    }
    await modelLoading;
  }
}

// Initialize Groq client
const groq = new Groq({ apiKey: GROQ_API_KEY });

// Cosine similarity
function cosineSimilarity(a, b) {
  let dot = 0,
    magA = 0,
    magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

// Function to get poster from TMDB
async function getMoviePoster(title) {
  const url = "https://api.themoviedb.org/3/search/movie";
  try {
    const response = await axios.get(url, {
      params: { api_key: TMDB_API_KEY, query: title },
    });
    const data = response.data;
    if (data.results && data.results.length > 0) {
      const posterPath = data.results[0].poster_path;
      if (posterPath) {
        return `https://image.tmdb.org/t/p/w500${posterPath}`;
      }
    }
  } catch (e) {
    console.error(`TMDB fetch error for ${title}: ${e}`);
  }
  return null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const userQuery = req.body.query || "";
  if (!userQuery) {
    return res.status(400).json({ error: "Query is required" });
  }

  // Wait for embedding model to load
  await ensureModel();
  if (!embeddingModel) {
    return res.status(503).json({ error: "Embedding model loading, try again." });
  }

  // Encode query into embedding
  const queryEmbedding = await embeddingModel(userQuery, {
    pooling: "mean",
    normalize: true,
  });
  const queryVector = Array.from(queryEmbedding.data);

  // Compute similarity with all movies
  const scoredMovies = movies.map((movie) => ({
    ...movie,
    score: cosineSimilarity(queryVector, movie.embedding),
  }));

  // Sort and pick top 5
  const recommendedMovies = scoredMovies
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  // Add poster URLs
  await Promise.all(
    recommendedMovies.map(async (movie) => {
      movie.poster_url = await getMoviePoster(movie.title);
    })
  );

  // Generate nice message with Groq
  const movieTitles = recommendedMovies.map((m) => m.title);
  const contextText = recommendedMovies
    .map((m) => `${m.title}: ${m.overview || ""}`)
    .join("\n");
  const prompt = `You are a movie expert. Based on the following context, answer the request:\n${contextText}\nRequest: Recommend these movies to a user: ${movieTitles.join(
    ", "
  )}`;

  let message = "";
  try {
    const completion = await groq.chat.completions.create({
      model: "llama3-8b-8192",
      messages: [{ role: "user", content: prompt }],
    });
    message = completion.choices[0].message.content.replace(/[\*_`]+/g, "");
  } catch (e) {
    message = "Here are some movie recommendations!";
  }

  res.json({
    recommendations: recommendedMovies,
    message,
  });
}