import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Game, AccessibilityFeature } from '../services/api';

interface GameFormProps {
  initialGame?: Game;
  onSubmit: (game: Game) => void;
  onCancel: () => void;
}


// Helper function to generate random accessibility features
const generateRandomFeatures = (): AccessibilityFeature[] => {
  const features: AccessibilityFeature[] = [];
  const featureTemplates = {
    Visual: ['Colorblind Mode', 'Subtitles Customization', 'UI Scaling'],
    Auditory: ['Visual Cues for Audio', 'Separate Volume Controls'],
    Motor: ['Remappable Controls'],
    Cognitive: ['Tutorials', 'Adjustable Difficulty'],
  };

  for (const category in featureTemplates) {
    const categoryFeatures = featureTemplates[category as keyof typeof featureTemplates];
    for (const feature of categoryFeatures) {
      if (Math.random() > 0.5) { // 50% chance to include a feature
        features.push({
          category,
          feature,
          implemented: Math.random() > 0.3, // 70% chance to be implemented
          rating: Math.floor(Math.random() * 3) + 3, // Rating between 3 and 5
          notes: '',
        });
      }
    }
  }
  return features;
};

export default function GameForm({ initialGame, onSubmit, onCancel }: GameFormProps) {
  const [game, setGame] = useState<Game>(
    initialGame || {
      title: '',
      developer: '',
      release_year: new Date().getFullYear(),
      platforms: [],
      genre: '',
      accessibility_features: [],
      reviewed_by: '',
    }
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.length > 2) {
      const handler = setTimeout(() => {
        const fetchGames = async () => {
          setIsSearching(true);
          // Placeholder for RAWG API call
          console.log(`Searching for: ${searchQuery}`);
          const apiKey = import.meta.env.VITE_RAWG_API_KEY;
          console.log('API Key exists:', !!apiKey);
          console.log('API Key length:', apiKey?.length);
          if (apiKey) {
            try {
              const response = await fetch(`https://api.rawg.io/api/games?search=${searchQuery}&key=${apiKey}`);
              if (!response.ok) {
                console.error('RAWG API request failed:', response.status, response.statusText);
                const errorData = await response.json();
                console.error('Error details:', errorData);
                setSearchResults([]);
                return;
              }
              const data = await response.json();
              console.log('RAWG API Response:', data);
              setSearchResults(data.results || []);
            } catch (error) {
              console.error('Error fetching from RAWG API:', error);
              setSearchResults([]);
            }
          } else {
            console.error('VITE_RAWG_API_KEY is not set in the .env file.');
          }
          setIsSearching(false);
        };
        fetchGames();
      }, 500); // 500ms debounce delay

      return () => {
        clearTimeout(handler);
      };
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSelectGame = async (selectedGame: any) => {
    console.log('Selected game from RAWG (search result):', selectedGame);
    
    // Fetch detailed game information
    const apiKey = import.meta.env.VITE_RAWG_API_KEY;
    try {
      const detailResponse = await fetch(`https://api.rawg.io/api/games/${selectedGame.id}?key=${apiKey}`);
      const detailedGame = await detailResponse.json();
      console.log('Detailed game from RAWG:', detailedGame);
      
      const gameData = {
        ...game,
        title: detailedGame.name || selectedGame.name || '',
        developer: detailedGame.developers?.[0]?.name || detailedGame.publishers?.[0]?.name || 'Unknown Developer',
        release_year: detailedGame.released ? new Date(detailedGame.released).getFullYear() : new Date().getFullYear(),
        platforms: detailedGame.platforms?.map((p: any) => p.platform?.name).filter(Boolean) || [],
        genre: detailedGame.genres?.[0]?.name || '',
        accessibility_features: generateRandomFeatures(),
      };
      console.log('Processed game data:', gameData);
      setGame(gameData);
    } catch (error) {
      console.error('Error fetching game details:', error);
      // Fallback to search result data
      const gameData = {
        ...game,
        title: selectedGame.name || '',
        developer: 'Unknown Developer',
        release_year: selectedGame.released ? new Date(selectedGame.released).getFullYear() : new Date().getFullYear(),
        platforms: selectedGame.platforms?.map((p: any) => p.platform?.name).filter(Boolean) || [],
        genre: selectedGame.genres?.[0]?.name || '',
        accessibility_features: generateRandomFeatures(),
      };
      setGame(gameData);
    }
    
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(game);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-2xl border border-gray-100 animate-fadeIn">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {initialGame ? 'Edit Game' : 'Add New Game'}
      </h2>

      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">Game Title</label>
        <Search className="absolute left-3 top-10 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search for a game..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {isSearching && <div className="p-2">Searching...</div>}
        {searchResults.length > 0 && (
          <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg">
            {searchResults.map((result) => (
              <div
                key={result.id}
                onClick={() => handleSelectGame(result)}
                className="p-2 hover:bg-gray-100 cursor-pointer"
              >
                {result.name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Display selected game info */}
      {game.title && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <p className="text-lg font-semibold">{game.title}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Developer</label>
            <p className="text-lg">{game.developer}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Release Year</label>
            <p className="text-lg">{game.release_year}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
            <p className="text-lg">{game.genre}</p>
          </div>
        </div>
      )}

      {game.platforms && game.platforms.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Platforms</label>
          <div className="flex flex-wrap gap-2">
            {game.platforms.map((platform) => (
              <span key={platform} className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                {platform}
              </span>
            ))}
          </div>
        </div>
      )}

      {(game.accessibility_features?.length || 0) > 0 && (
        <div className="border-t pt-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Accessibility Features</h3>
          <div className="space-y-2">
            {(game.accessibility_features || []).map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                      {feature.category}
                    </span>
                    <span className="font-medium text-gray-800">{feature.feature}</span>
                    {feature.implemented && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                        ✓ Implemented
                      </span>
                    )}
                    {feature.rating && (
                      <span className="text-sm text-gray-600">
                        Rating: {feature.rating}/5
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
        >
          {initialGame ? 'Update Game' : 'Add Game'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 font-medium"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
