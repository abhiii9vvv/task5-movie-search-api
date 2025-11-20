const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory movies array
let movies = [
  { id: 1, title: "Inception", rating: 9 },
  { id: 2, title: "Interstellar", rating: 8.5 },
  { id: 3, title: "Dangal", rating: 8.4 }
];

// GET /movies/search?title=<query>
app.get('/movies/search', (req, res) => {
  const { title } = req.query;
  
  // If no title query parameter provided
  if (!title) {
    return res.status(400).json({ error: "Query parameter 'title' is required" });
  }
  
  // Filter movies by title (case-insensitive partial match)
  const searchQuery = title.toLowerCase();
  const results = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery)
  );
  
  res.json(results);
});

// Start server
app.listen(PORT, () => {
  console.log(`Movie Search API running on http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/movies/search?title=stel`);
});
