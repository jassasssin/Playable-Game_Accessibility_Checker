import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://2024jasonr_db_user:H6iLFWc1UfY8Pe8Z@gameaccessibilitychecke.uvf8bvb.mongodb.net/gameAccessibility?retryWrites=true&w=majority';

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  developer: String,
  release_year: Number,
  overall_accessibility_score: Number
}, {
  timestamps: true
});

const Game = mongoose.model('Game', gameSchema);

async function checkGames() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const totalGames = await Game.countDocuments();
    console.log(`📊 Total games in database: ${totalGames}`);
    
    // Get all game titles sorted alphabetically
    const games = await Game.find({}, 'title developer release_year overall_accessibility_score')
      .sort({ title: 1 });
    
    console.log('\n📋 All games in database:\n');
    games.forEach((game, index) => {
      console.log(`${(index + 1).toString().padStart(3, ' ')}. ${game.title} (${game.release_year}) - ${game.developer} [Score: ${game.overall_accessibility_score}%]`);
    });
    
    // Check for any duplicates
    const titleCounts = {};
    games.forEach(game => {
      const normalized = game.title.toLowerCase().trim();
      titleCounts[normalized] = (titleCounts[normalized] || 0) + 1;
    });
    
    const duplicates = Object.entries(titleCounts).filter(([_, count]) => count > 1);
    
    if (duplicates.length > 0) {
      console.log('\n⚠️  Duplicates found:');
      duplicates.forEach(([title, count]) => {
        console.log(`  - "${title}" appears ${count} times`);
      });
    } else {
      console.log('\n✅ No duplicates found - all games are unique!');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

checkGames();
