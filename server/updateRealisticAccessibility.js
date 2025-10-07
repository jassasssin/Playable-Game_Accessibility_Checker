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

// Improved scoring algorithm
function calculateAccessibilityScore(features) {
  if (!features || features.length === 0) return 0;
  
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
    totalWeight += 5 * weight;
  });
  
  return totalWeight > 0 ? Math.round((totalWeightedScore / totalWeight) * 100) : 0;
}

// Comprehensive accessibility features for different game types
const realisticGameData = {
  'The Last of Us Part II': {
    features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Industry-leading visual accessibility' },
      { category: 'Visual', feature: 'Text-to-speech', implemented: true, rating: 5, notes: 'Full menu narration' },
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 5, notes: 'Multiple colorblind options' },
      { category: 'Visual', feature: 'Large text options', implemented: true, rating: 5, notes: 'Adjustable text size' },
      { category: 'Auditory', feature: 'Enhanced listen mode', implemented: true, rating: 5, notes: 'Visual representation of sounds' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Comprehensive subtitle system' },
      { category: 'Auditory', feature: 'Visual sound indicators', implemented: true, rating: 5, notes: 'Directional audio cues' },
      { category: 'Motor', feature: 'Customizable controls', implemented: true, rating: 5, notes: 'Extensive remapping' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 5, notes: 'Multiple assist levels' },
      { category: 'Motor', feature: 'Hold button toggle', implemented: true, rating: 5, notes: 'Convert holds to toggles' },
      { category: 'Cognitive', feature: 'Puzzle skip', implemented: true, rating: 4, notes: 'Can skip puzzles' },
      { category: 'General', feature: 'Difficulty modifiers', implemented: true, rating: 5, notes: 'Granular difficulty control' }
    ]
  },
  'Valorant': {
    features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Visual', feature: 'Enemy highlight', implemented: true, rating: 5, notes: 'Clear enemy outlines' },
      { category: 'Visual', feature: 'High contrast mode', implemented: false, rating: 0, notes: 'Not available' },
      { category: 'Auditory', feature: 'Visual sound indicators', implemented: true, rating: 4, notes: 'Footsteps shown visually' },
      { category: 'Auditory', feature: 'Subtitles', implemented: false, rating: 0, notes: 'Limited voice line subtitles' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 5, notes: 'Full remapping' },
      { category: 'Motor', feature: 'Auto-sprint', implemented: false, rating: 0, notes: 'Not available' },
      { category: 'Cognitive', feature: 'Tutorial mode', implemented: true, rating: 4, notes: 'Practice range available' },
      { category: 'Speech', feature: 'Ping system', implemented: true, rating: 4, notes: 'Communication without voice' }
    ]
  },
  'Elden Ring': {
    features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: false, rating: 0, notes: 'Not available' },
      { category: 'Visual', feature: 'High contrast mode', implemented: false, rating: 0, notes: 'Not available' },
      { category: 'Visual', feature: 'Subtitles', implemented: false, rating: 0, notes: 'No dialogue subtitles' },
      { category: 'Auditory', feature: 'Visual audio cues', implemented: false, rating: 0, notes: 'Audio-dependent gameplay' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 4, notes: 'Control customization' },
      { category: 'Motor', feature: 'Auto-lock camera', implemented: true, rating: 3, notes: 'Basic lock-on' },
      { category: 'Motor', feature: 'Simplified controls', implemented: false, rating: 0, notes: 'Complex control scheme' },
      { category: 'Cognitive', feature: 'Difficulty options', implemented: false, rating: 0, notes: 'No difficulty settings' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: false, rating: 0, notes: 'Minimal guidance' },
      { category: 'General', feature: 'Summons', implemented: true, rating: 4, notes: 'AI companions' },
      { category: 'General', feature: 'Co-op mode', implemented: true, rating: 4, notes: 'Multiplayer assistance' }
    ]
  },
  'Minecraft': {
    features: [
      { category: 'Visual', feature: 'Text-to-speech', implemented: true, rating: 5, notes: 'Screen reader support' },
      { category: 'Visual', feature: 'High contrast textures', implemented: true, rating: 3, notes: 'Resource packs available' },
      { category: 'Visual', feature: 'Colorblind modes', implemented: false, rating: 0, notes: 'Not built-in' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Sound subtitles available' },
      { category: 'Motor', feature: 'Auto-jump', implemented: true, rating: 4, notes: 'Reduces button presses' },
      { category: 'Motor', feature: 'Touch controls', implemented: true, rating: 4, notes: 'Mobile version' },
      { category: 'Cognitive', feature: 'Peaceful mode', implemented: true, rating: 5, notes: 'No enemies' },
      { category: 'Cognitive', feature: 'Creative mode', implemented: true, rating: 5, notes: 'No survival pressure' },
      { category: 'General', feature: 'Adjustable difficulty', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  'Fortnite': {
    features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 5, notes: 'Comprehensive options' },
      { category: 'Visual', feature: 'Visualize sound effects', implemented: true, rating: 5, notes: 'Excellent visual audio' },
      { category: 'Visual', feature: 'High contrast mode', implemented: false, rating: 0, notes: 'Not available' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 3, notes: 'Basic subtitles' },
      { category: 'Motor', feature: 'Auto-run', implemented: true, rating: 4, notes: 'Reduces button holding' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 5, notes: 'Full customization' },
      { category: 'Motor', feature: 'Build assist', implemented: true, rating: 3, notes: 'Some building help' },
      { category: 'Cognitive', feature: 'Tutorial mode', implemented: true, rating: 4, notes: 'Creative practice' },
      { category: 'Speech', feature: 'Ping system', implemented: true, rating: 4, notes: 'Non-verbal communication' }
    ]
  }
};

// Generic realistic features for games not specifically defined
function getGenericFeatures(genre, title) {
  const baseFeatures = [
    { category: 'Visual', feature: 'Colorblind modes', implemented: Math.random() > 0.4, rating: Math.random() > 0.5 ? 4 : 3 },
    { category: 'Visual', feature: 'Subtitles', implemented: Math.random() > 0.3, rating: 4 },
    { category: 'Visual', feature: 'High contrast mode', implemented: Math.random() > 0.7, rating: 4 },
    { category: 'Visual', feature: 'UI scaling', implemented: Math.random() > 0.5, rating: 3 },
    { category: 'Auditory', feature: 'Visual audio cues', implemented: Math.random() > 0.6, rating: 3 },
    { category: 'Auditory', feature: 'Mono audio option', implemented: Math.random() > 0.7, rating: 3 },
    { category: 'Motor', feature: 'Custom key bindings', implemented: Math.random() > 0.3, rating: 4 },
    { category: 'Motor', feature: 'Auto-aim/assist', implemented: Math.random() > 0.5, rating: 3 },
    { category: 'Motor', feature: 'Hold to toggle', implemented: Math.random() > 0.6, rating: 3 },
    { category: 'Cognitive', feature: 'Tutorial mode', implemented: Math.random() > 0.4, rating: 3 },
    { category: 'Cognitive', feature: 'Quest markers', implemented: Math.random() > 0.3, rating: 4 },
    { category: 'Cognitive', feature: 'Pause in combat', implemented: Math.random() > 0.7, rating: 3 },
    { category: 'General', feature: 'Difficulty options', implemented: Math.random() > 0.3, rating: 4 },
    { category: 'Speech', feature: 'Text chat', implemented: Math.random() > 0.5, rating: 3 }
  ];

  // Filter and add notes
  return baseFeatures
    .filter(f => Math.random() > 0.3) // Don't include all features
    .map(f => ({
      ...f,
      notes: f.implemented ? 'Available' : 'Not available'
    }));
}

async function updateAllGames() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const games = await Game.find();
    console.log(`📊 Found ${games.length} games to update\n`);

    let updateCount = 0;
    for (const game of games) {
      let newFeatures;
      
      if (realisticGameData[game.title]) {
        newFeatures = realisticGameData[game.title].features;
        console.log(`🎯 Using specific data for: ${game.title}`);
      } else {
        newFeatures = getGenericFeatures(game.genre, game.title);
        console.log(`🎲 Generated realistic data for: ${game.title}`);
      }

      const newScore = calculateAccessibilityScore(newFeatures);
      
      await Game.findByIdAndUpdate(game._id, {
        accessibility_features: newFeatures,
        overall_accessibility_score: newScore,
        last_checked: new Date()
      });

      updateCount++;
      console.log(`   ✅ Updated: ${game.title} - New Score: ${newScore}% (was ${game.overall_accessibility_score}%)\n`);
    }

    console.log(`\n🎉 Successfully updated ${updateCount} games with realistic accessibility data!`);
    console.log('📈 Scores now use weighted algorithm and include unimplemented features\n');
    
    // Show statistics
    const updatedGames = await Game.find();
    const scores = updatedGames.map(g => g.overall_accessibility_score);
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    const maxScore = Math.max(...scores);
    const minScore = Math.min(...scores);
    
    console.log('📊 New Statistics:');
    console.log(`   Average Score: ${avgScore.toFixed(1)}%`);
    console.log(`   Highest Score: ${maxScore}%`);
    console.log(`   Lowest Score: ${minScore}%`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

updateAllGames();
