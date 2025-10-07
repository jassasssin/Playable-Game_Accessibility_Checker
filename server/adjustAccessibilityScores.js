import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://2024jasonr_db_user:H6iLFWc1UfY8Pe8Z@gameaccessibilitychecke.uvf8bvb.mongodb.net/gameAccessibility?retryWrites=true&w=majority';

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

// Realistic scoring algorithm with caps
function calculateRealisticScore(features) {
  if (!features || features.length === 0) return 0;
  
  const categoryWeights = {
    'Visual': 1.2,
    'Auditory': 1.2,
    'Motor': 1.1,
    'Cognitive': 1.0,
    'Speech': 0.9,
    'General': 0.7
  };

  let totalWeightedScore = 0;
  let totalWeight = 0;
  
  features.forEach(feature => {
    // Skip if feature is not implemented or has no rating
    if (feature.implemented === false) return;
    
    const weight = categoryWeights[feature.category] || 1.0;
    // Use rating if available, otherwise assume 3/5 for implemented features
    const featureRating = feature.rating ? Math.min(feature.rating, 4) : 3;
    const featureScore = featureRating * weight;
    
    totalWeightedScore += featureScore;
    totalWeight += 5 * weight; // Max possible score per feature is 5
  });
  
  // Calculate base score (0-100)
  let score = totalWeight > 0 ? (totalWeightedScore / totalWeight) * 100 : 0;
  
  // Apply non-linear scaling to make high scores harder to achieve
  score = Math.pow(score / 100, 1.2) * 100;
  
  // Ensure score is between 5 and 90 (no perfect scores, no zeros for games with features)
  return Math.min(Math.max(Math.round(score), 5), 90);
}

async function adjustScores() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const games = await Game.find();
    console.log(`📊 Found ${games.length} games to update\n`);

    let updateCount = 0;
    for (const game of games) {
      const currentScore = game.overall_accessibility_score;
      const newScore = calculateRealisticScore(game.accessibility_features);
      
      // Always update to ensure consistent scoring
      await Game.findByIdAndUpdate(game._id, {
        overall_accessibility_score: newScore,
        last_checked: new Date()
      });
      
      updateCount++;
      console.log(`   🔄 Updated: ${game.title} - ${currentScore}% → ${newScore}%`);
    }

    // Show statistics
    const updatedGames = await Game.find();
    const scores = updatedGames.map(g => g.overall_accessibility_score);
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    const maxScore = Math.max(...scores);
    const minScore = Math.min(...scores);
    
    console.log('\n📊 New Score Statistics:');
    console.log(`   Games updated: ${updateCount}/${games.length}`);
    console.log(`   Average Score: ${avgScore.toFixed(1)}%`);
    console.log(`   Highest Score: ${maxScore}%`);
    console.log(`   Lowest Score: ${minScore}%`);
    
    console.log('\n✅ Score adjustment complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

adjustScores();
