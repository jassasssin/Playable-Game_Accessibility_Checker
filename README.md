# Game Accessibility Checker

A full-stack application to track and evaluate accessibility features in video games, built with React, TypeScript, Node.js, Express, and MongoDB.

## INSTRUCTIONS TO VIEW THE SITE -

- 1- INSTALL THE DEPENDENCIES MENTIONED BELOW
- 2- SAVE THE CODE TO YOUR MACHINE 
- 3- START THE BACKEND SERVER 
- 4- THEN VIEW THE WEBSITE ON GITHUB - https://jassasssin.github.io/Playable-Game_Accessibility_Checker/ OR ON THE LOCAL HOST http://localhost:5173

## Features

- 📊 Dashboard with statistics (total games, average accessibility score, total features)
- 🎮 Add, edit, and delete games
- ♿ Track accessibility features across multiple categories (Visual, Audio, Motor, Cognitive)
- 🔍 Search games by title, developer, or genre
- 📈 Automatic accessibility score calculation
- 💾 MongoDB database for persistent storage

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **CORS** enabled for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB instance)

## Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. The MongoDB connection is already configured in `server/server.js` with your credentials:
   - Database: `gameAccessibility`
   - Connection string is embedded in the server file

## Running the Application

### Option 1: Run both servers separately

**Terminal 1 - Backend Server:**
```bash
npm run server
```
This starts the Express server on `http://localhost:3001`

**Terminal 2 - Frontend Development Server:**
```bash
npm run dev
```
This starts the Vite dev server on `http://localhost:5173`

### Option 2: Run both servers together (recommended)
```bash
npm start
```

## API Endpoints

### Games
- `GET /api/games` - Get all games
- `GET /api/games/:id` - Get a single game by ID
- `POST /api/games` - Create a new game
- `PUT /api/games/:id` - Update a game
- `DELETE /api/games/:id` - Delete a game

### Statistics
- `GET /api/stats` - Get statistics (total games, average accessibility score)

### Health Check
- `GET /health` - Check if server is running

## Database Schema

### Game Model
```javascript
{
  title: String (required),
  developer: String (required),
  release_year: Number,
  platforms: [String],
  genre: String,
  reviewed_by: String,
  overall_accessibility_score: Number (0-100),
  accessibility_features: [AccessibilityFeature],
  last_checked: Date,
  timestamps: true
}
```

### Accessibility Feature Model
```javascript
{
  category: String (required) - e.g., "Visual", "Audio", "Motor", "Cognitive",
  feature: String (required) - e.g., "Colorblind Mode", "Subtitles",
  implemented: Boolean,
  rating: Number (1-5),
  notes: String
}
```

## Sample Data

The database currently contains 3 sample games:
1. **The Last of Us Part II** - 100% accessibility score
2. **God of War Ragnarök** - 75% accessibility score
3. **Spider-Man: Miles Morales** - 67% accessibility score

## Usage

1. **View Games**: The homepage displays all games in a card layout
2. **Search**: Use the search bar to filter games by title, developer, or genre
3. **Add Game**: Click the "Add Game" button to create a new game entry
4. **Edit Game**: Click the edit icon on any game card to modify it
5. **Delete Game**: Click the delete icon to remove a game (with confirmation)
6. **Accessibility Features**: Each game can have multiple accessibility features with ratings

## Development

### Build for Production
```bash
npm run build
```

### Lint Code
```bash
npm run lint
```

### Type Check
```bash
npm run typecheck
```

## Project Structure

```
MONGO/
├── server/
│   └── server.js          # Express backend server
├── src/
│   ├── components/        # React components
│   ├── services/          # API service layer
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── package.json
└── README.md
```

## MongoDB Connection Details

- **Username**: 2024jasonr_db_user
- **Cluster**: gameaccessibilitychecke.uvf8bvb.mongodb.net
- **Database**: gameAccessibility

## Troubleshooting

### Backend not connecting to MongoDB
- Verify your MongoDB Atlas cluster is running
- Check if your IP address is whitelisted in MongoDB Atlas
- Ensure the connection string in `server/server.js` is correct

### Frontend not loading data
- Make sure the backend server is running on port 3001
- Check browser console for CORS errors
- Verify the API_BASE_URL in `src/services/api.ts` is correct

### Port already in use
- Kill the process using the port:
  ```bash
  lsof -ti:3001 | xargs kill -9  # For backend
  lsof -ti:5173 | xargs kill -9  # For frontend
  ```

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License
