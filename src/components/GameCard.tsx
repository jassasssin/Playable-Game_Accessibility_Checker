import { Trash2, Edit2, Calendar, User, Star } from 'lucide-react';
import { Game } from '../services/api';

interface GameCardProps {
  game: Game;
  onEdit: (game: Game) => void;
  onDelete: (id: string) => void;
}

export default function GameCard({ game, onEdit, onDelete }: GameCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    if (score >= 40) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const features = game.accessibility_features || [];
  const implementedCount = features.filter((f) => f.implemented).length;
  const totalCount = features.length;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200 hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{game.title}</h3>
          <p className="text-gray-600">{game.developer}</p>
        </div>
        <div
          className={`px-4 py-2 rounded-xl font-bold text-2xl border-2 shadow-sm ${getScoreColor(
            game.overall_accessibility_score || 0
          )}`}
        >
          {game.overall_accessibility_score || 0}%
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {game.release_year && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar size={16} />
            <span>{game.release_year}</span>
          </div>
        )}
        {game.reviewed_by && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <User size={16} />
            <span>Reviewed by {game.reviewed_by}</span>
          </div>
        )}
        {game.genre && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">Genre:</span> {game.genre}
          </div>
        )}
      </div>

      {game.platforms && game.platforms.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {game.platforms.map((platform) => (
            <span
              key={platform}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
            >
              {platform}
            </span>
          ))}
        </div>
      )}

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-gray-700">Accessibility Features</span>
          <span className="text-gray-600">
            {implementedCount} / {totalCount} implemented
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${totalCount > 0 ? (implementedCount / totalCount) * 100 : 0}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 mb-4 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2 text-sm p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <span
              className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                feature.implemented ? 'bg-green-500 shadow-sm shadow-green-300' : 'bg-gray-300'
              }`}
            ></span>
            <span className="px-2 py-0.5 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 text-xs rounded-md font-medium">
              {feature.category}
            </span>
            <span className={`flex-1 ${feature.implemented ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
              {feature.feature}
            </span>
            {feature.rating && (
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < (feature.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-4 border-t border-gray-100">
        <button
          onClick={() => onEdit(game)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
        >
          <Edit2 size={16} />
          Edit
        </button>
        <button
          onClick={() => game.id && onDelete(game.id)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
