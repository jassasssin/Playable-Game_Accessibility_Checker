import { Gamepad2, TrendingUp, CheckCircle } from 'lucide-react';

interface DashboardProps {
  totalGames: number;
  averageScore: number;
  totalFeatures: number;
}

export default function Dashboard({ totalGames, averageScore, totalFeatures }: DashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Total Games</p>
            <p className="text-4xl font-bold text-white">{totalGames}</p>
          </div>
          <Gamepad2 size={48} className="opacity-80" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium mb-1">Average Accessibility</p>
            <p className="text-4xl font-bold text-white">{averageScore.toFixed(1)}%</p>
          </div>
          <TrendingUp size={48} className="opacity-80" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm font-medium mb-1">Total Features Tracked</p>
            <p className="text-4xl font-bold text-white">{totalFeatures}</p>
          </div>
          <CheckCircle size={48} className="opacity-80" />
        </div>
      </div>
    </div>
  );
}
