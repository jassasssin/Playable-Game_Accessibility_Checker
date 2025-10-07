import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://2024jasonr_db_user:H6iLFWc1UfY8Pe8Z@gameaccessibilitychecke.uvf8bvb.mongodb.net/gameAccessibility?retryWrites=true&w=majority';

// Game Schema (same as server.js)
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

// Games to add
const gamesToAdd = [
  {
    title: 'Valorant',
    developer: 'Riot Games',
    release_year: 2020,
    platforms: ['PC'],
    genre: 'Tactical Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options available' },
      { category: 'Visual', feature: 'Enemy highlight', implemented: true, rating: 5, notes: 'Clear enemy outlines' },
      { category: 'Auditory', feature: 'Visual sound indicators', implemented: true, rating: 4, notes: 'Footsteps and gunfire shown visually' }
    ]
  },
  {
    title: 'PUBG',
    developer: 'PUBG Corporation',
    release_year: 2017,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Mobile'],
    genre: 'Battle Royale',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'Auto-pickup', implemented: true, rating: 4, notes: 'Automatic item collection' },
      { category: 'General', feature: 'Aim assist (Console)', implemented: true, rating: 3, notes: 'Available on console versions' }
    ]
  },
  {
    title: 'Fortnite',
    developer: 'Epic Games',
    release_year: 2017,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
    genre: 'Battle Royale',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 5, notes: 'Comprehensive colorblind options' },
      { category: 'Auditory', feature: 'Visualize sound effects', implemented: true, rating: 5, notes: 'Excellent visual audio indicators' },
      { category: 'Motor', feature: 'Auto-run', implemented: true, rating: 4, notes: 'Reduces button holding' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 5, notes: 'Fully customizable controls' }
    ]
  },
  {
    title: 'CS2',
    developer: 'Valve',
    release_year: 2023,
    platforms: ['PC'],
    genre: 'Tactical Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 3, notes: 'Basic contrast options' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 5, notes: 'Extensive control customization' },
      { category: 'Auditory', feature: 'Subtitles', implemented: false, rating: 2, notes: 'Limited audio cues' }
    ]
  },
  {
    title: 'GTA V',
    developer: 'Rockstar Games',
    release_year: 2013,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitle system' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Adjustable aim assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 3, notes: 'Some difficulty adjustments available' }
    ]
  },
  {
    title: 'EA FC 25',
    developer: 'EA Sports',
    release_year: 2024,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Sports',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind settings' },
      { category: 'Motor', feature: 'Simplified controls', implemented: true, rating: 5, notes: 'One-button control scheme available' },
      { category: 'Cognitive', feature: 'Tutorial mode', implemented: true, rating: 4, notes: 'Comprehensive training' }
    ]
  },
  {
    title: 'Minecraft',
    developer: 'Mojang Studios',
    release_year: 2011,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
    genre: 'Sandbox',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Text-to-speech', implemented: true, rating: 5, notes: 'Excellent screen reader support' },
      { category: 'Motor', feature: 'Auto-jump', implemented: true, rating: 4, notes: 'Reduces button presses' },
      { category: 'Cognitive', feature: 'Peaceful mode', implemented: true, rating: 5, notes: 'No enemies, relaxed gameplay' },
      { category: 'General', feature: 'Creative mode', implemented: true, rating: 5, notes: 'No survival pressure' }
    ]
  },
  {
    title: 'League of Legends',
    developer: 'Riot Games',
    release_year: 2009,
    platforms: ['PC'],
    genre: 'MOBA',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Motor', feature: 'Quick cast', implemented: true, rating: 4, notes: 'Reduces clicks needed' },
      { category: 'Cognitive', feature: 'Practice mode', implemented: true, rating: 5, notes: 'Safe environment to learn' }
    ]
  },
  {
    title: 'Roblox',
    developer: 'Roblox Corporation',
    release_year: 2006,
    platforms: ['PC', 'Mobile', 'Xbox'],
    genre: 'Platform/Game Creation',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Zoom controls', implemented: true, rating: 4, notes: 'Camera zoom options' },
      { category: 'Motor', feature: 'Touch controls', implemented: true, rating: 4, notes: 'Mobile-friendly controls' },
      { category: 'General', feature: 'Varied difficulty', implemented: true, rating: 5, notes: 'Wide range of game difficulties' }
    ]
  },
  {
    title: 'Red Dead Redemption 2',
    developer: 'Rockstar Games',
    release_year: 2018,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Comprehensive subtitle options' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Multiple aim assist levels' },
      { category: 'Motor', feature: 'Tap assist', implemented: true, rating: 5, notes: 'Converts button mashing to holds' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 4, notes: 'Clear navigation assistance' }
    ]
  }
];

async function seedGames() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('🎮 Adding games...');
    
    for (const gameData of gamesToAdd) {
      // Calculate accessibility score
      const features = gameData.accessibility_features || [];
      const implementedCount = features.filter(f => f.implemented).length;
      const score = features.length > 0 ? Math.round((implementedCount / features.length) * 100) : 0;

      const game = new Game({
        ...gameData,
        overall_accessibility_score: score,
        last_checked: new Date()
      });

      await game.save();
      console.log(`✅ Added: ${gameData.title} (Accessibility Score: ${score}%)`);
    }

    console.log('🎉 All games added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedGames();
