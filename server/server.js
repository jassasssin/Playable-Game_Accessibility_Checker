import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://2024jasonr_db_user:H6iLFWc1UfY8Pe8Z@gameaccessibilitychecke.uvf8bvb.mongodb.net/gameAccessibility?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Game Schema
const accessibilityFeatureSchema = new mongoose.Schema({
  category: { type: String, required: true },
  feature: { type: String, required: true },
  implemented: { type: Boolean, default: false },
  rating: { type: Number, min: 1, max: 5 },
  notes: String
});

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  developer: { type: String, required: true },
  release_year: Number,
  platforms: [String],
  genre: String,
  reviewed_by: String,
  overall_accessibility_score: { type: Number, default: 0 },
  accessibility_features: [accessibilityFeatureSchema],
  last_checked: { type: Date, default: Date.now }
}, {
  timestamps: true
});

const Game = mongoose.model('Game', gameSchema);

// Routes

// Get all games
app.get('/api/games', async (req, res) => {
  try {
    const games = await Game.find().sort({ updatedAt: -1 });
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single game
app.get('/api/games/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Improved accessibility score calculation with weighted features
function calculateAccessibilityScore(features) {
  if (!features || features.length === 0) return 0;
  
  // Weight categories by importance
  const categoryWeights = {
    'Visual': 1.2,
    'Auditory': 1.2,
    'Motor': 1.1,
    'Cognitive': 1.0,
    'Speech': 1.0,
    'General': 0.8
  };
  
  let totalWeightedScore = 0;
  let totalWeight = 0;
  
  features.forEach(feature => {
    const weight = categoryWeights[feature.category] || 1.0;
    const featureScore = feature.implemented ? (feature.rating || 3) : 0;
    totalWeightedScore += featureScore * weight;
    totalWeight += 5 * weight; // Max rating is 5
  });
  
  return totalWeight > 0 ? Math.round((totalWeightedScore / totalWeight) * 100) : 0;
}

// Create game
app.post('/api/games', async (req, res) => {
  try {
    console.log('Received game data:', req.body);
    const features = req.body.accessibility_features || [];
    const score = calculateAccessibilityScore(features);

    const game = new Game({
      ...req.body,
      overall_accessibility_score: score,
      last_checked: new Date()
    });

    await game.save();
    console.log('Game saved successfully:', game);
    res.status(201).json(game);
  } catch (error) {
    console.error('Error creating game:', error);
    res.status(400).json({ error: error.message });
  }
});

// Update game
app.put('/api/games/:id', async (req, res) => {
  try {
    const features = req.body.accessibility_features || [];
    const score = calculateAccessibilityScore(features);

    const game = await Game.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        overall_accessibility_score: score,
        last_checked: new Date()
      },
      { new: true, runValidators: true }
    );

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    res.json(game);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete game
app.delete('/api/games/:id', async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get stats
app.get('/api/stats', async (req, res) => {
  try {
    const games = await Game.find();
    const totalGames = games.length;
    const averageScore = totalGames > 0
      ? games.reduce((sum, game) => sum + (game.overall_accessibility_score || 0), 0) / totalGames
      : 0;

    res.json({
      totalGames,
      averageAccessibilityScore: averageScore
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
