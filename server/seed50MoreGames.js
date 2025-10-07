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

// 50 Additional Popular Games
const gamesToAdd = [
  {
    title: 'Red Dead Redemption 2',
    developer: 'Rockstar Games',
    release_year: 2018,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitle options' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Multiple aim assist levels' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation markers' },
      { category: 'General', feature: 'Difficulty options', implemented: false, rating: 2, notes: 'Limited difficulty customization' }
    ]
  },
  {
    title: 'Grand Theft Auto V',
    developer: 'Rockstar Games',
    release_year: 2013,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'GPS navigation', implemented: true, rating: 5, notes: 'Clear route guidance' },
      { category: 'General', feature: 'Character switching', implemented: true, rating: 4, notes: 'Different playstyles available' }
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
      { category: 'Visual', feature: 'UI scaling', implemented: true, rating: 5, notes: 'Adjustable UI size' },
      { category: 'Motor', feature: 'Creative mode', implemented: true, rating: 5, notes: 'No combat required' },
      { category: 'Cognitive', feature: 'Peaceful mode', implemented: true, rating: 5, notes: 'No hostile mobs' },
      { category: 'General', feature: 'Text-to-speech', implemented: true, rating: 4, notes: 'Menu narration available' }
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
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 5, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Visualize sound effects', implemented: true, rating: 5, notes: 'Directional sound indicators' },
      { category: 'Motor', feature: 'Auto-run', implemented: true, rating: 4, notes: 'Reduces button holding' },
      { category: 'Speech', feature: 'Ping system', implemented: true, rating: 5, notes: 'Non-verbal communication' }
    ]
  },
  {
    title: 'Valorant',
    developer: 'Riot Games',
    release_year: 2020,
    platforms: ['PC'],
    genre: 'Tactical Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind filters' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 3, notes: 'Basic subtitle support' },
      { category: 'Motor', feature: 'Custom keybinds', implemented: true, rating: 5, notes: 'Full control remapping' },
      { category: 'Cognitive', feature: 'Practice range', implemented: true, rating: 5, notes: 'Training environment' }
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
      { category: 'Motor', feature: 'Smart cast', implemented: true, rating: 4, notes: 'Reduced button presses' },
      { category: 'Cognitive', feature: 'Practice tool', implemented: true, rating: 5, notes: 'Training mode available' },
      { category: 'General', feature: 'Champion variety', implemented: true, rating: 5, notes: 'Different difficulty levels' }
    ]
  },
  {
    title: 'Dota 2',
    developer: 'Valve',
    release_year: 2013,
    platforms: ['PC'],
    genre: 'MOBA',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'Quick cast', implemented: true, rating: 4, notes: 'Simplified casting' },
      { category: 'Cognitive', feature: 'Tutorial mode', implemented: true, rating: 4, notes: 'Learning resources' },
      { category: 'General', feature: 'Hero complexity range', implemented: true, rating: 4, notes: 'Easy to hard heroes' }
    ]
  },
  {
    title: 'Counter-Strike 2',
    developer: 'Valve',
    release_year: 2023,
    platforms: ['PC'],
    genre: 'Tactical Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'Custom keybinds', implemented: true, rating: 5, notes: 'Full control customization' },
      { category: 'Auditory', feature: 'Subtitles', implemented: false, rating: 2, notes: 'Limited subtitle support' },
      { category: 'Cognitive', feature: 'Practice mode', implemented: true, rating: 4, notes: 'Offline practice available' }
    ]
  },
  {
    title: 'Roblox',
    developer: 'Roblox Corporation',
    release_year: 2006,
    platforms: ['PC', 'Mobile', 'Xbox'],
    genre: 'Platform',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'UI scaling', implemented: true, rating: 4, notes: 'Adjustable interface' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy control scheme' },
      { category: 'Cognitive', feature: 'Game variety', implemented: true, rating: 5, notes: 'Different difficulty games' },
      { category: 'General', feature: 'Social features', implemented: true, rating: 5, notes: 'Community support' }
    ]
  },
  {
    title: 'The Sims 4',
    developer: 'Maxis',
    release_year: 2014,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Life Simulation',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'UI scaling', implemented: true, rating: 4, notes: 'Adjustable UI size' },
      { category: 'Motor', feature: 'Pause anytime', implemented: true, rating: 5, notes: 'No time pressure' },
      { category: 'Cognitive', feature: 'Simple gameplay', implemented: true, rating: 5, notes: 'Easy to understand' },
      { category: 'General', feature: 'Creative mode', implemented: true, rating: 5, notes: 'Build without restrictions' }
    ]
  },
  {
    title: 'Stardew Valley',
    developer: 'ConcernedApe',
    release_year: 2016,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
    genre: 'Farming Simulation',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Cognitive', feature: 'No time pressure', implemented: true, rating: 5, notes: 'Play at your own pace' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy control scheme' },
      { category: 'Visual', feature: 'Zoom options', implemented: true, rating: 4, notes: 'Adjustable zoom level' },
      { category: 'General', feature: 'Relaxing gameplay', implemented: true, rating: 5, notes: 'Low stress experience' }
    ]
  },
  {
    title: 'Dark Souls III',
    developer: 'FromSoftware',
    release_year: 2016,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: false, rating: 2, notes: 'No colorblind support' },
      { category: 'Motor', feature: 'Custom key bindings', implemented: true, rating: 4, notes: 'Control customization' },
      { category: 'Cognitive', feature: 'Summons', implemented: true, rating: 4, notes: 'Co-op assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: false, rating: 2, notes: 'Fixed difficulty' }
    ]
  },
  {
    title: 'Sekiro: Shadows Die Twice',
    developer: 'FromSoftware',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 3, notes: 'Basic subtitle support' },
      { category: 'Motor', feature: 'Custom controls', implemented: true, rating: 4, notes: 'Remappable buttons' },
      { category: 'Cognitive', feature: 'Practice mode', implemented: false, rating: 2, notes: 'Limited practice options' },
      { category: 'General', feature: 'Difficulty options', implemented: false, rating: 2, notes: 'Fixed difficulty' }
    ]
  },
  {
    title: 'Bloodborne',
    developer: 'FromSoftware',
    release_year: 2015,
    platforms: ['PlayStation'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: false, rating: 2, notes: 'No colorblind support' },
      { category: 'Motor', feature: 'Custom controls', implemented: true, rating: 3, notes: 'Limited customization' },
      { category: 'Cognitive', feature: 'Co-op mode', implemented: true, rating: 4, notes: 'Multiplayer assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: false, rating: 2, notes: 'Fixed difficulty' }
    ]
  },
  {
    title: 'Skyrim',
    developer: 'Bethesda Game Studios',
    release_year: 2011,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: false, rating: 2, notes: 'Limited aim assistance' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Difficulty slider', implemented: true, rating: 5, notes: 'Adjustable difficulty' }
    ]
  },
  {
    title: 'Fallout 4',
    developer: 'Bethesda Game Studios',
    release_year: 2015,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'VATS system', implemented: true, rating: 5, notes: 'Pause-and-target combat' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Bioshock Infinite',
    developer: 'Irrational Games',
    release_year: 2013,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'First-Person Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Objective markers', implemented: true, rating: 5, notes: 'Clear guidance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Portal 2',
    developer: 'Valve',
    release_year: 2011,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Puzzle',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Excellent subtitle system' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Minimal button usage' },
      { category: 'Cognitive', feature: 'Hint system', implemented: true, rating: 4, notes: 'Contextual hints available' },
      { category: 'General', feature: 'Co-op mode', implemented: true, rating: 5, notes: 'Partner assistance' }
    ]
  },
  {
    title: 'Half-Life: Alyx',
    developer: 'Valve',
    release_year: 2020,
    platforms: ['PC'],
    genre: 'VR Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Multiple movement options', implemented: true, rating: 5, notes: 'Teleport and smooth locomotion' },
      { category: 'Cognitive', feature: 'Adjustable difficulty', implemented: true, rating: 4, notes: 'Multiple difficulty settings' },
      { category: 'General', feature: 'Comfort options', implemented: true, rating: 5, notes: 'VR comfort settings' }
    ]
  },
  {
    title: 'Beat Saber',
    developer: 'Beat Games',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Meta Quest'],
    genre: 'Rhythm VR',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Color customization' },
      { category: 'Motor', feature: 'No fail mode', implemented: true, rating: 5, notes: 'Practice without failure' },
      { category: 'Cognitive', feature: 'Practice mode', implemented: true, rating: 5, notes: 'Slow down songs' },
      { category: 'General', feature: 'Difficulty levels', implemented: true, rating: 5, notes: 'Easy to Expert+' }
    ]
  },
  {
    title: 'Resident Evil 4 Remake',
    developer: 'Capcom',
    release_year: 2023,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Survival Horror',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 4, notes: 'Visual clarity options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Comprehensive subtitle system' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Silent Hill 2 Remake',
    developer: 'Bloober Team',
    release_year: 2024,
    platforms: ['PC', 'PlayStation'],
    genre: 'Survival Horror',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Map markers', implemented: true, rating: 4, notes: 'Navigation assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Combat and puzzle difficulty' }
    ]
  },
  {
    title: 'Metal Gear Solid V',
    developer: 'Kojima Productions',
    release_year: 2015,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Stealth Action',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Reflex mode', implemented: true, rating: 4, notes: 'Slow-motion assist' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Buddy system', implemented: true, rating: 5, notes: 'AI companion assistance' }
    ]
  },
  {
    title: 'Uncharted 4',
    developer: 'Naughty Dog',
    release_year: 2016,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Puzzle hints', implemented: true, rating: 5, notes: 'Optional hint system' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Tomb Raider (2013)',
    developer: 'Crystal Dynamics',
    release_year: 2013,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Survival instinct', implemented: true, rating: 5, notes: 'Highlights objectives' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Batman: Arkham Knight',
    developer: 'Rocksteady Studios',
    release_year: 2015,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Detective vision', implemented: true, rating: 5, notes: 'Highlights interactive objects' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Counter prompts', implemented: true, rating: 4, notes: 'Visual combat cues' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' }
    ]
  },
  {
    title: 'Spider-Man (2018)',
    developer: 'Insomniac Games',
    release_year: 2018,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Excellent visual accessibility' },
      { category: 'Motor', feature: 'Auto-complete QTE', implemented: true, rating: 5, notes: 'Skip quick-time events' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Infamous Second Son',
    developer: 'Sucker Punch Productions',
    release_year: 2014,
    platforms: ['PlayStation'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Map markers', implemented: true, rating: 4, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Days Gone',
    developer: 'Bend Studio',
    release_year: 2019,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Ratchet & Clank: Rift Apart',
    developer: 'Insomniac Games',
    release_year: 2021,
    platforms: ['PlayStation', 'PC'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 5, notes: 'Excellent visual options' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 5, notes: 'Multiple assist levels' },
      { category: 'Cognitive', feature: 'Simplified traversal', implemented: true, rating: 4, notes: 'Reduced complexity' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Sackboy: A Big Adventure',
    developer: 'Sumo Digital',
    release_year: 2020,
    platforms: ['PlayStation', 'PC'],
    genre: 'Platformer',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 4, notes: 'Visual clarity options' },
      { category: 'Motor', feature: 'Co-op assistance', implemented: true, rating: 5, notes: 'Partner can help' },
      { category: 'Cognitive', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy to learn' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Optional challenges' }
    ]
  },
  {
    title: 'Crash Bandicoot 4',
    developer: 'Toys for Bob',
    release_year: 2020,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Platformer',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'Modern mode', implemented: true, rating: 4, notes: 'Infinite lives option' },
      { category: 'Cognitive', feature: 'Practice mode', implemented: false, rating: 2, notes: 'Limited practice options' },
      { category: 'General', feature: 'Difficulty modes', implemented: true, rating: 4, notes: 'Retro vs Modern' }
    ]
  },
  {
    title: 'Spyro Reignited Trilogy',
    developer: 'Toys for Bob',
    release_year: 2018,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Platformer',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Easy control scheme' },
      { category: 'Cognitive', feature: 'Guidebook', implemented: true, rating: 4, notes: 'In-game help system' },
      { category: 'General', feature: 'Relaxed gameplay', implemented: true, rating: 5, notes: 'Low pressure experience' }
    ]
  },
  {
    title: 'Psychonauts 2',
    developer: 'Double Fine Productions',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Platformer',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Motor', feature: 'Invincibility mode', implemented: true, rating: 5, notes: 'Optional god mode' },
      { category: 'Cognitive', feature: 'Hint system', implemented: true, rating: 5, notes: 'Contextual hints' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Extensive accessibility options' }
    ]
  },
  {
    title: 'A Plague Tale: Innocence',
    developer: 'Asobo Studio',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Objective markers', implemented: true, rating: 5, notes: 'Clear guidance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'A Plague Tale: Requiem',
    developer: 'Asobo Studio',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 4, notes: 'Visual clarity options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 5, notes: 'Excellent subtitle system' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Improved aim assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Kena: Bridge of Spirits',
    developer: 'Ember Lab',
    release_year: 2021,
    platforms: ['PC', 'PlayStation'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 4, notes: 'Clear navigation' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Returnal',
    developer: 'Housemarque',
    release_year: 2021,
    platforms: ['PlayStation', 'PC'],
    genre: 'Roguelike',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 4, notes: 'Visual clarity options' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Suspend cycle', implemented: true, rating: 5, notes: 'Save mid-run' },
      { category: 'General', feature: 'Difficulty options', implemented: false, rating: 2, notes: 'Limited difficulty options' }
    ]
  },
  {
    title: 'Sifu',
    developer: 'Sloclap',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Beat em up',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Simplified controls', implemented: false, rating: 2, notes: 'Complex control scheme' },
      { category: 'Cognitive', feature: 'Practice mode', implemented: true, rating: 4, notes: 'Training area available' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 4, notes: 'Student mode added post-launch' }
    ]
  },
  {
    title: 'Ghostwire: Tokyo',
    developer: 'Tango Gameworks',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'High contrast mode', implemented: true, rating: 4, notes: 'Visual clarity options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Waypoint system', implemented: true, rating: 5, notes: 'Clear navigation' }
    ]
  },
  {
    title: 'Deathloop',
    developer: 'Arkane Studios',
    release_year: 2021,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'First-Person Shooter',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 4, notes: 'Multiple colorblind options' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear objective tracking' }
    ]
  },
  {
    title: 'Dishonored 2',
    developer: 'Arkane Studios',
    release_year: 2016,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Stealth Action',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Dark vision', implemented: true, rating: 4, notes: 'Highlights enemies and objects' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Prey (2017)',
    developer: 'Arkane Studios',
    release_year: 2017,
    platforms: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Immersive Sim',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 3, notes: 'Basic aim assistance' },
      { category: 'Cognitive', feature: 'Objective markers', implemented: true, rating: 5, notes: 'Clear guidance' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Outer Wilds',
    developer: 'Mobius Digital',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Exploration',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Auto-pilot', implemented: true, rating: 4, notes: 'Automated flight assistance' },
      { category: 'Cognitive', feature: 'Ship log', implemented: true, rating: 5, notes: 'Tracks discoveries' },
      { category: 'General', feature: 'Reduced frights mode', implemented: true, rating: 4, notes: 'Less scary encounters' }
    ]
  },
  {
    title: 'The Outer Worlds',
    developer: 'Obsidian Entertainment',
    release_year: 2019,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action RPG',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Comprehensive subtitles' },
      { category: 'Motor', feature: 'Auto-aim', implemented: true, rating: 4, notes: 'Aim assistance available' },
      { category: 'Cognitive', feature: 'Quest markers', implemented: true, rating: 5, notes: 'Clear objective tracking' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Grounded',
    developer: 'Obsidian Entertainment',
    release_year: 2022,
    platforms: ['PC', 'Xbox'],
    genre: 'Survival',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Arachnophobia mode', implemented: true, rating: 5, notes: 'Replaces spiders with blobs' },
      { category: 'Auditory', feature: 'Subtitles', implemented: true, rating: 4, notes: 'Good subtitle support' },
      { category: 'Motor', feature: 'Custom controls', implemented: true, rating: 4, notes: 'Remappable buttons' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Multiple difficulty levels' }
    ]
  },
  {
    title: 'Pentiment',
    developer: 'Obsidian Entertainment',
    release_year: 2022,
    platforms: ['PC', 'Xbox'],
    genre: 'Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Font options', implemented: true, rating: 5, notes: 'Multiple readable fonts' },
      { category: 'Motor', feature: 'Simple controls', implemented: true, rating: 5, notes: 'Point and click' },
      { category: 'Cognitive', feature: 'No time pressure', implemented: true, rating: 5, notes: 'Take your time' },
      { category: 'General', feature: 'Narrative focus', implemented: true, rating: 5, notes: 'Story-driven experience' }
    ]
  },
  {
    title: 'Tunic',
    developer: 'Andrew Shouldice',
    release_year: 2022,
    platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
    genre: 'Action-Adventure',
    reviewed_by: 'Admin',
    accessibility_features: [
      { category: 'Visual', feature: 'Colorblind modes', implemented: true, rating: 3, notes: 'Basic colorblind support' },
      { category: 'Motor', feature: 'No fail mode', implemented: true, rating: 5, notes: 'Optional invincibility' },
      { category: 'Cognitive', feature: 'Hint system', implemented: true, rating: 4, notes: 'In-game manual' },
      { category: 'General', feature: 'Difficulty options', implemented: true, rating: 5, notes: 'Extensive accessibility options' }
    ]
  }
];

async function seedGames() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('🎮 Adding 50 more popular games...');
    
    let successCount = 0;
    let skippedCount = 0;
    
    for (const gameData of gamesToAdd) {
      try {
        // Check if game already exists
        const existingGame = await Game.findOne({ title: gameData.title });
        if (existingGame) {
          console.log(`⏭️  Skipped: ${gameData.title} (already exists)`);
          skippedCount++;
          continue;
        }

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
        console.log(`✅ [${successCount}/${gamesToAdd.length - skippedCount}] Added: ${gameData.title} (Accessibility Score: ${score}%)`);
      } catch (error) {
        console.error(`❌ Error adding ${gameData.title}:`, error.message);
      }
    }

    console.log(`\n🎉 Successfully added ${successCount} new games!`);
    if (skippedCount > 0) {
      console.log(`⏭️  Skipped ${skippedCount} games (already existed)`);
    }
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedGames();
