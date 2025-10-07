// Types
export interface AccessibilityFeature {
  category: string;
  feature: string;
  implemented: boolean;
  rating?: number;
  notes?: string;
}

export interface Game {
  _id?: string;
  id?: string;
  title: string;
  developer: string;
  release_year?: number;
  platforms?: string[];
  genre?: string;
  reviewed_by?: string;
  overall_accessibility_score?: number;
  accessibility_features?: AccessibilityFeature[];
  last_checked?: string;
  createdAt?: string;
  updatedAt?: string;
}

const API_BASE_URL = 'http://localhost:3001/api';

export const gameApi = {
  async getAll(): Promise<Game[]> {
    const response = await fetch(`${API_BASE_URL}/games`);
    if (!response.ok) {
      throw new Error('Failed to fetch games');
    }
    const games = await response.json();
    return games.map((game: any) => ({
      ...game,
      id: game._id || game.id,
    }));
  },

  async getById(id: string): Promise<Game> {
    const response = await fetch(`${API_BASE_URL}/games/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch game');
    }
    const game = await response.json();
    return {
      ...game,
      id: game._id || game.id,
    };
  },

  async create(game: Game): Promise<Game> {
    const response = await fetch(`${API_BASE_URL}/games`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(game),
    });

    if (!response.ok) {
      throw new Error('Failed to create game');
    }

    const newGame = await response.json();
    return {
      ...newGame,
      id: newGame._id || newGame.id,
    };
  },

  async update(id: string, game: Partial<Game>): Promise<Game> {
    const response = await fetch(`${API_BASE_URL}/games/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(game),
    });

    if (!response.ok) {
      throw new Error('Failed to update game');
    }

    const updatedGame = await response.json();
    return {
      ...updatedGame,
      id: updatedGame._id || updatedGame.id,
    };
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/games/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete game');
    }
  },

  async getStats(): Promise<{ totalGames: number; averageAccessibilityScore: number }> {
    const response = await fetch(`${API_BASE_URL}/stats`);
    if (!response.ok) {
      throw new Error('Failed to fetch stats');
    }
    return response.json();
  },
};
