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

// 50 Popular Games to Add
const gamesToAdd = [
  {
    title: 'The Last of Us Part II',
    developer: 'Naughty Dog',
    release_year: 2020,
    platforms: ['PlayStation'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Industry-leading visual accessibility' },
      { category: 'Visual', feature: 'Text-to-speech', implemented: true, rating: 5, notes: 'Full menu narration' },
      { category: 'Auditory', feature: 'Enhanced listen mode', implemented: true, rating: 5, notes: 'Visual representation of sounds' },
      { category: 'Motor', feature: 'Customizable controls', implemented: true, rating: 5, notes: 'Extensive remapping options' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 5, notes: 'Multiple levels of assistance' }
    ]
  },
  {
    title: 'God of War Ragnarök',
    developer: 'Santa Monica Studio',
    release_year: 2022,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Excellent visual clarity' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Comprehensive subtitle system' },
      { category: 'Motor', feature: 'Auto-pickup', implemented: true, rating: 4, notes: 'Reduces button presses' },
      { category: 'Cognitive', feature: 'Puzzle hints', implemented: true, rating: 4, notes: 'Adjustable hint system' }
    ]
  },
  {
    title: 'Spider-Man: Miles Morales',
    developer: 'Insomniac Games',
    release_year: 2020,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Clear enemy and object highlighting' },
      { category: 'Motor', feature: 'Auto-complete QTE', implemented: true, rating: 5, notes: 'Skip quick-time events' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Elden Ring',
    developer: 'FromSoftware',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: false, rating: 2, notes: 'Limited visual options' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 4, notes: 'Control customization available' },
      { category: 'Cognitive', feature: 'Summons', implemented: true, rating: 4, notes: 'AI companions for assistance' },
      { category: 'General', feature: 'Co-op mode', implemented: true, rating: 4, notes: 'Multiplayer assistance available' }
    ]
  },
  {
    title: 'Hogwarts Legacy',
    developer: 'Avalanche Software',
    release_year: 2023,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle options' },
      { category: 'Motor', feature: 'Simplified controls', implemented: true, rating: 4, notes: 'Reduced button complexity' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty settings' }
    ]
  },
  {
    title: 'Cyberpunk 2077',
    developer: 'CD Projekt Red',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Detailed subtitle system' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Minimap', implemented: true, rating: 4, notes: 'Navigation assistance' }
    ]
  },
  {
    title: 'Apex Legends',
    developer: 'Respawn Entertainment',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Battle Royale',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Visual sound indicators', implemented: true, rating: 4, notes: 'Directional sound cues' },
      { category: 'Speech', feature: 'Ping system', implemented: true, rating: 5, notes: 'Communication without voice' },
      { category: 'Motor', feature: 'Auto-sprint', implemented: true, rating: 4, notes: 'Reduces button holding' }
    ]
  },
  {
    title: 'Overwatch 2',
    developer: 'Blizzard Entertainment',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Hero Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind filters' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Voice line subtitles' },
      { category: 'Motor', feature: 'Auto-climb', implemented: true, rating: 3, notes: 'Some character-specific assists' },
      { category: 'General', feature: 'Hero variety', implemented: true, rating: 5, notes: 'Different playstyles for different abilities' }
    ]
  },
  {
    title: 'Call of Duty: Modern Warfare II',
    developer: 'Infinity Ward',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'First-Person Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-sprint', implemented: true, rating: 4, notes: 'Tactical sprint options' },
      { category: 'Motor', feature: 'Aim assist', implemented: true, rating: 4, notes: 'Controller aim assistance' }
    ]
  },
  {
    title: 'Destiny 2',
    developer: 'Bungie',
    release_year: 2017,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Looter Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Dialogue subtitles' },
      { category: 'Motor', feature: 'Auto-reload', implemented: false, rating: 2, notes: 'Limited motor assists' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty tiers' }
    ]
  },
  {
    title: 'Warzone 2.0',
    developer: 'Infinity Ward',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Battle Royale',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind filters' },
      { category: 'Auditory', feature: 'Visual audio cues', implemented: true, rating: 3, notes: 'Some visual indicators' },
      { category: 'Motor', feature: 'Auto-sprint', implemented: true, rating: 4, notes: 'Movement assists' },
      { category: 'Speech', feature: 'Ping system', implemented: true, rating: 4, notes: 'Non-verbal communication' }
    ]
  },
  {
    title: 'Stray',
    developer: 'BlueTwelve Studio',
    release_year: 2022,
    platforms: ['PC', 'PlayStation'],
    genre: 'Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-jump', implemented: true, rating: 5, notes: 'Contextual jumping' },
      { category: 'Cognitive', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy to learn' },
      { category: 'General', feature: 'Relaxed pace', implemented: true, rating: 5, notes: 'No time pressure' }
    ]
  },
  {
    title: 'Animal Crossing: New Horizons',
    developer: 'Nintendo',
    release_year: 2020,
    platforms: ['Nintendo Switch'],
    genre: 'Life Simulation',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Cognitive', feature: 'No time pressure', implemented: true, rating: 5, notes: 'Play at your own pace' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy button layout' },
      { category: 'Visual', feature: 'Colorblind friendly', implemented: true, rating: 4, notes: 'Clear visual design' },
      { category: 'General', feature: 'Relaxing gameplay', implemented: true, rating: 5, notes: 'Low stress experience' }
    ]
  },
  {
    title: 'The Witcher 3: Wild Hunt',
    developer: 'CD Projekt Red',
    release_year: 2015,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 4, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' },
      { category: 'Motor', feature: 'Alternative movement', implemented: true, rating: 3, notes: 'Simplified movement option' }
    ]
  },
  {
    title: 'Hades',
    developer: 'Supergiant Games',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Roguelike',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'General', feature: 'God Mode', implemented: true, rating: 5, notes: 'Gradual damage reduction' },
      { category: 'Visual', feature: 'High contrast', implemented: true, rating: 4, notes: 'Clear visual design' },
      { category: 'Cognitive', feature: 'Persistent progression', implemented: true, rating: 5, notes: 'Progress carries over' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Full dialogue subtitles' }
    ]
  },
  {
    title: 'Celeste',
    developer: 'Maddy Makes Games',
    release_year: 2018,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Platformer',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'General', feature: 'Assist Mode', implemented: true, rating: 5, notes: 'Extensive difficulty modifiers' },
      { category: 'Motor', feature: 'Infinite stamina', implemented: true, rating: 5, notes: 'Optional assist feature' },
      { category: 'Cognitive', feature: 'Invincibility option', implemented: true, rating: 5, notes: 'Can enable in assist mode' },
      { category: 'Visual', feature: 'Screen shake toggle', implemented: true, rating: 4, notes: 'Reduce visual effects' }
    ]
  },
  {
    title: 'Horizon Forbidden West',
    developer: 'Guerrilla Games',
    release_year: 2022,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Excellent visual accessibility' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Comprehensive subtitle system' },
      { category: 'Motor', feature: 'Auto-sprint', implemented: true, rating: 4, notes: 'Reduces button holding' },
      { category: 'Cognitive', feature: 'Quest guidance', implemented: true, rating: 5, notes: 'Clear objective markers' }
    ]
  },
  {
    title: 'Ghost of Tsushima',
    developer: 'Sucker Punch Productions',
    release_year: 2020,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Cognitive', feature: 'Guiding Wind', implemented: true, rating: 5, notes: 'Visual navigation aid' },
      { category: 'Motor', feature: 'Simplified controls', implemented: true, rating: 3, notes: 'Some control assists' }
    ]
  },
  {
    title: 'Resident Evil Village',
    developer: 'Capcom',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Survival Horror',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' },
      { category: 'Cognitive', feature: 'Map markers', implemented: true, rating: 4, notes: 'Clear navigation' }
    ]
  },
  {
    title: 'It Takes Two',
    developer: 'Hazelight Studios',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Co-op Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Asymmetric gameplay', implemented: true, rating: 5, notes: 'Different difficulty roles' },
      { category: 'Cognitive', feature: 'Visual hints', implemented: true, rating: 4, notes: 'Puzzle assistance' },
      { category: 'General', feature: 'Co-op assistance', implemented: true, rating: 5, notes: 'Partner can help' }
    ]
  },
  {
    title: 'Fall Guys',
    developer: 'Mediatonic',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Party Game',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy to learn controls' },
      { category: 'Cognitive', feature: 'Visual cues', implemented: true, rating: 4, notes: 'Clear objective markers' },
      { category: 'General', feature: 'Casual gameplay', implemented: true, rating: 5, notes: 'Low pressure environment' }
    ]
  },
  {
    title: 'Among Us',
    developer: 'InnerSloth',
    release_year: 2018,
    platforms: ['PC', 'Mobile', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Social Deduction',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 5, notes: 'Symbols for colors' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Point and click' },
      { category: 'Speech', feature: 'Text chat', implemented: true, rating: 5, notes: 'No voice required' },
      { category: 'Cognitive', feature: 'Simple mechanics', implemented: true, rating: 5, notes: 'Easy to understand' }
    ]
  },
  {
    title: 'Splatoon 3',
    developer: 'Nintendo',
    release_year: 2022,
    platforms: ['Nintendo Switch'],
    genre: 'Third-Person Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Color lock options' },
      { category: 'Motor', feature: 'Motion controls optional', implemented: true, rating: 5, notes: 'Multiple control schemes' },
      { category: 'Cognitive', feature: 'Tutorial mode', implemented: true, rating: 5, notes: 'Comprehensive training' },
      { category: 'General', feature: 'Single-player mode', implemented: true, rating: 4, notes: 'Practice without pressure' }
    ]
  },
  {
    title: 'Rocket League',
    developer: 'Psyonix',
    release_year: 2015,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Sports',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Team color options' },
      { category: 'Motor', feature: 'Custom controls', implemented: true, rating: 5, notes: 'Full button remapping' },
      { category: 'Cognitive', feature: 'Training mode', implemented: true, rating: 5, notes: 'Practice environment' },
      { category: 'General', feature: 'Bot matches', implemented: true, rating: 4, notes: 'Practice against AI' }
    ]
  },
  {
    title: 'Dead by Daylight',
    developer: 'Behaviour Interactive',
    release_year: 2016,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
    genre: 'Survival Horror',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Visual terror radius', implemented: true, rating: 3, notes: 'Some visual indicators' },
      { category: 'Motor', feature: 'Skill check assistance', implemented: false, rating: 2, notes: 'Limited motor assists' },
      { category: 'Cognitive', feature: 'Tutorial mode', implemented: true, rating: 3, notes: 'Basic tutorial available' }
    ]
  },
  {
    title: 'Sea of Thieves',
    developer: 'Rare',
    release_year: 2018,
    platforms: ['PC', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-sail', implemented: false, rating: 2, notes: 'Limited automation' },
      { category: 'General', feature: 'Co-op friendly', implemented: true, rating: 5, notes: 'Team-based gameplay' }
    ]
  },
  {
    title: 'Genshin Impact',
    developer: 'HoYoverse',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Mobile'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Full voice acting subtitles' },
      { category: 'Motor', feature: 'Auto-combat', implemented: true, rating: 3, notes: 'Some auto features' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty scaling', implemented: true, rating: 4, notes: 'World level system' }
    ]
  },
  {
    title: 'Final Fantasy XIV',
    developer: 'Square Enix',
    release_year: 2013,
    platforms: ['PC', 'PlayStation'],
    genre: 'MMORPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'UI scaling', implemented: true, rating: 5, notes: 'Highly customizable UI' },
      { category: 'Motor', feature: 'Controller support', implemented: true, rating: 5, notes: 'Excellent controller integration' },
      { category: 'Cognitive', feature: 'Story skip options', implemented: true, rating: 4, notes: 'Can skip cutscenes' },
      { category: 'General', feature: 'Solo-friendly', implemented: true, rating: 4, notes: 'Trust system for dungeons' }
    ]
  },
  {
    title: 'World of Warcraft',
    developer: 'Blizzard Entertainment',
    release_year: 2004,
    platforms: ['PC'],
    genre: 'MMORPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'Click-to-move', implemented: true, rating: 4, notes: 'Alternative movement' },
      { category: 'Cognitive', feature: 'Quest helper', implemented: true, rating: 5, notes: 'Clear quest tracking' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty tiers' }
    ]
  },
  {
    title: 'Diablo IV',
    developer: 'Blizzard Entertainment',
    release_year: 2023,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-pickup', implemented: true, rating: 4, notes: 'Automatic loot collection' },
      { category: 'Cognitive', feature: 'Map markers', implemented: true, rating: 5, notes: 'Clear navigation' }
    ]
  },
  {
    title: 'Baldurs Gate 3',
    developer: 'Larian Studios',
    release_year: 2023,
    platforms: ['PC', 'PlayStation'],
    genre: 'RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind filters' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Excellent subtitle system' },
      { category: 'Cognitive', feature: 'Turn-based combat', implemented: true, rating: 5, notes: 'No time pressure in combat' },
      { category: 'Motor', feature: 'Dice automation', implemented: true, rating: 4, notes: 'Optional auto-rolls' }
    ]
  },
  {
    title: 'Starfield',
    developer: 'Bethesda Game Studios',
    release_year: 2023,
    platforms: ['PC', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Assassins Creed Valhalla',
    developer: 'Ubisoft',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-parkour', implemented: true, rating: 4, notes: 'Simplified traversal' },
      { category: 'Cognitive', feature: 'Quest guidance', implemented: true, rating: 5, notes: 'Clear objective markers' }
    ]
  },
  {
    title: 'Far Cry 6',
    developer: 'Ubisoft',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'First-Person Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind filters' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-drive', implemented: true, rating: 4, notes: 'Automatic vehicle navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty settings' }
    ]
  },
  {
    title: 'Dying Light 2',
    developer: 'Techland',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Survival Horror',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-climb', implemented: false, rating: 2, notes: 'Limited parkour assists' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Back 4 Blood',
    developer: 'Turtle Rock Studios',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Co-op Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Aim assist', implemented: true, rating: 4, notes: 'Controller aim assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty tiers' }
    ]
  },
  {
    title: 'Monster Hunter Rise',
    developer: 'Capcom',
    release_year: 2021,
    platforms: ['PC', 'Nintendo Switch'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Target camera', implemented: true, rating: 4, notes: 'Auto-camera tracking' },
      { category: 'Motor', feature: 'Simplified controls', implemented: false, rating: 2, notes: 'Complex control scheme' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 4, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Co-op assistance', implemented: true, rating: 5, notes: 'Multiplayer help available' }
    ]
  },
  {
    title: 'Persona 5 Royal',
    developer: 'Atlus',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'JRPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Full dialogue subtitles' },
      { category: 'Cognitive', feature: 'Turn-based combat', implemented: true, rating: 5, notes: 'No time pressure' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels including very easy' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 4, notes: 'Menu-based gameplay' }
    ]
  },
  {
    title: 'Dragon Age: Inquisition',
    developer: 'BioWare',
    release_year: 2014,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Cognitive', feature: 'Tactical camera', implemented: true, rating: 5, notes: 'Pause and plan combat' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty settings' },
      { category: 'Motor', feature: 'Auto-attack', implemented: true, rating: 3, notes: 'Basic auto-combat' }
    ]
  },
  {
    title: 'Mass Effect Legendary Edition',
    developer: 'BioWare',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Excellent subtitle system' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Dialogue wheel', implemented: true, rating: 5, notes: 'Clear conversation options' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Hitman 3',
    developer: 'IO Interactive',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Stealth',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Instinct mode', implemented: true, rating: 4, notes: 'Highlights important objects' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Cognitive', feature: 'Mission stories', implemented: true, rating: 5, notes: 'Guided assassination paths' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Control',
    developer: 'Remedy Entertainment',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Aim assist', implemented: true, rating: 4, notes: 'Adjustable aim assistance' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Multiple assist levels' },
      { category: 'General', feature: 'Assist mode', implemented: true, rating: 5, notes: 'Extensive difficulty modifiers' }
    ]
  },
  {
    title: 'Death Stranding',
    developer: 'Kojima Productions',
    release_year: 2019,
    platforms: ['PC', 'PlayStation'],
    genre: 'Action',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-balance', implemented: true, rating: 3, notes: 'Some traversal assists' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty settings' }
    ]
  },
  {
    title: 'Doom Eternal',
    developer: 'id Software',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'First-Person Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 3, notes: 'Basic subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: false, rating: 2, notes: 'Limited aim assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Wide range of difficulties' }
    ]
  },
  {
    title: 'Hollow Knight',
    developer: 'Team Cherry',
    release_year: 2017,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Metroidvania',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast', implemented: true, rating: 4, notes: 'Clear visual design' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 4, notes: 'Remappable controls' },
      { category: 'Cognitive', feature: 'Map markers', implemented: true, rating: 4, notes: 'Navigation assistance' },
      { category: 'General', feature: 'Charms system', implemented: true, rating: 4, notes: 'Customize difficulty via charms' }
    ]
  },
  {
    title: 'Ori and the Will of the Wisps',
    developer: 'Moon Studios',
    release_year: 2020,
    platforms: ['PC', 'Xbox', 'Nintendo Switch'],
    genre: 'Metroidvania',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: false, rating: 2, notes: 'Limited visual options' },
      { category: 'Motor', feature: 'Custom controls', implemented: true, rating: 4, notes: 'Remappable buttons' },
      { category: 'Cognitive', feature: 'Map system', implemented: true, rating: 5, notes: 'Excellent navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty modes' }
    ]
  },
  {
    title: 'Cuphead',
    developer: 'Studio MDHR',
    release_year: 2017,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Run and Gun',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast', implemented: false, rating: 2, notes: 'Limited visual options' },
      { category: 'Motor', feature: 'Simple mode', implemented: true, rating: 4, notes: 'Easier difficulty option' },
      { category: 'Cognitive', feature: 'Pattern learning', implemented: true, rating: 3, notes: 'Consistent boss patterns' },
      { category: 'General', feature: 'Co-op mode', implemented: true, rating: 5, notes: 'Two-player assistance' }
    ]
  },
  {
    title: 'Terraria',
    developer: 'Re-Logic',
    release_year: 2011,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
    genre: 'Sandbox',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Zoom options', implemented: true, rating: 4, notes: 'Adjustable camera zoom' },
      { category: 'Motor', feature: 'Auto-swing', implemented: true, rating: 4, notes: 'Reduces button mashing' },
      { category: 'Cognitive', feature: 'Creative mode', implemented: true, rating: 5, notes: 'Journey mode for relaxed play' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty tiers' }
    ]
  },
  {
    title: 'No Mans Sky',
    developer: 'Hello Games',
    release_year: 2016,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Exploration',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'Auto-pilot', implemented: true, rating: 4, notes: 'Automated flight' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Creative mode', implemented: true, rating: 5, notes: 'No survival pressure' }
    ]
  },
  {
    title: 'Subnautica',
    developer: 'Unknown Worlds Entertainment',
    release_year: 2018,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Survival',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 4, notes: 'Straightforward control scheme' },
      { category: 'Cognitive', feature: 'Waypoint beacons', implemented: true, rating: 5, notes: 'Player-placed markers' },
      { category: 'General', feature: 'Freedom mode', implemented: true, rating: 5, notes: 'No hunger/thirst management' }
    ]
  }
];

async function seedGames() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('🎮 Adding 50 popular games...');
    
    let successCount = 0;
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
      successCount++;
      console.log(`✅ [${successCount}/50] Added: ${gameData.title} (Accessibility Score: ${score}%)`);
    }

    console.log(`\n🎉 Successfully added all ${successCount} games!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedGames();
