import { useState, useEffect } from 'react';
import { Plus, Search, AlertCircle } from 'lucide-react';
import GameCard from './components/GameCard';
import GameForm from './components/GameForm';
import Dashboard from './components/Dashboard';
import { gameApi, Game } from './services/api';

function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [filteredGames, setFilteredGames] = useState<Game[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({ totalGames: 0, averageScore: 0 });

  useEffect(() => {
    loadGames();
    loadStats();
  }, []);

  useEffect(() => {
    console.log('Search term:', searchTerm);
    console.log('Total games:', games.length);
    
    if (searchTerm.trim()) {
      const filtered = games.filter(
        (game) => {
          const titleMatch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
          const developerMatch = game.developer.toLowerCase().includes(searchTerm.toLowerCase());
          const genreMatch = game.genre?.toLowerCase().includes(searchTerm.toLowerCase()) || false;
          
          console.log(`Game: ${game.title}`, { titleMatch, developerMatch, genreMatch });
          
          return titleMatch || developerMatch || genreMatch;
        }
      );
      console.log('Filtered games count:', filtered.length);
      setFilteredGames(filtered);
    } else {
      console.log('No search term, showing all games');
      setFilteredGames(games);
    }
  }, [searchTerm, games]);

  const loadGames = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await gameApi.getAll();
      setGames(data);
      setFilteredGames(data);
    } catch (err) {
      setError('Failed to load games. Please check your connection.');
      console.error('Error loading games:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const data = await gameApi.getStats();
      setStats({
        totalGames: data.totalGames,
        averageScore: data.averageAccessibilityScore,
      });
    } catch (err) {
      console.error('Error loading stats:', err);
    }
  };

  const handleSubmit = async (game: Game) => {
    console.log('Submitting game:', game);
    try {
      setError(null);
      if (editingGame?.id) {
        await gameApi.update(editingGame.id, game);
      } else {
        await gameApi.create(game);
      }
      await loadGames();
      await loadStats();
      setShowForm(false);
      setEditingGame(null);
    } catch (err) {
      setError('Failed to save game. Please try again.');
      console.error('Error saving game:', err);
      if (err instanceof Error) {
        console.error('Error details:', err.message);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this game?')) {
      try {
        setError(null);
        await gameApi.delete(id);
        await loadGames();
        await loadStats();
      } catch (err) {
        setError('Failed to delete game. Please try again.');
        console.error('Error deleting game:', err);
      }
    }
  };

  const handleEdit = (game: Game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingGame(null);
  };

  const totalFeatures = games.reduce(
    (sum, game) => sum + (game.accessibility_features?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Playable
          </h1>
          <p className="text-gray-600 text-lg">
            Track and evaluate accessibility features in video games
          </p>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-red-800 font-medium">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        <Dashboard
          totalGames={stats.totalGames}
          averageScore={stats.averageScore}
          totalFeatures={totalFeatures}
        />

        {!showForm && (
          <>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search games by title, developer, or genre..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Plus size={20} />
                Add Game
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
                <p className="mt-4 text-gray-600 font-medium">Loading games...</p>
              </div>
            ) : filteredGames.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="text-6xl mb-4">ðŸŽ®</div>
                <p className="text-gray-600 text-lg font-medium mb-2">
                  {searchTerm
                    ? 'No games found matching your search.'
                    : 'No games added yet.'}
                </p>
                {!searchTerm && (
                  <p className="text-gray-500 text-sm">Click "Add Game" to get started!</p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {showForm && (
          <GameForm
            initialGame={editingGame || undefined}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}

export default App;