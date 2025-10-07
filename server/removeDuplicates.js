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

async function removeDuplicates() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('🔍 Finding duplicate games...');
    
    // Find all games
    const allGames = await Game.find({}).sort({ createdAt: 1 });
    console.log(`📊 Total games in database: ${allGames.length}`);
    
    // Track titles we've seen
    const seenTitles = new Map();
    const duplicates = [];
    
    for (const game of allGames) {
      const normalizedTitle = game.title.toLowerCase().trim();
      
      if (seenTitles.has(normalizedTitle)) {
        duplicates.push({
          id: game._id,
          title: game.title,
          createdAt: game.createdAt
        });
        console.log(`🔴 Duplicate found: "${game.title}" (ID: ${game._id})`);
      } else {
        seenTitles.set(normalizedTitle, game);
      }
    }
    
    if (duplicates.length === 0) {
      console.log('✅ No duplicates found!');
      process.exit(0);
      return;
    }
    
    console.log(`\n⚠️  Found ${duplicates.length} duplicate(s)`);
    console.log('\n🗑️  Removing duplicates (keeping oldest entries)...');
    
    let removedCount = 0;
    for (const dup of duplicates) {
      await Game.findByIdAndDelete(dup.id);
      console.log(`✅ Removed: "${dup.title}"`);
      removedCount++;
    }
    
    const finalCount = await Game.countDocuments();
    console.log(`\n🎉 Successfully removed ${removedCount} duplicate(s)!`);
    console.log(`📊 Final game count: ${finalCount}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

removeDuplicates();
