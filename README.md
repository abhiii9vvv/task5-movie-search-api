# Task 5 - Movie Search API

A simple Express.js API for searching movies based on title query.

## Features

- Search movies by title (case-insensitive partial match)
- In-memory data storage
- RESTful API design

## Installation

1. Clone the repository:
```bash
git clone https://github.com/abhiii9vvv/task5-movie-search-api.git
cd task5-movie-search-api
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoint

### Search Movies

**GET** `/movies/search?title=<query>`

Search for movies by title (case-insensitive).

#### Query Parameters:
- `title` (required) - Part of the movie title to search for

#### Example Requests:

```bash
# Search for movies containing "stel"
curl "http://localhost:3000/movies/search?title=stel"

# Search for movies containing "inc"
curl "http://localhost:3000/movies/search?title=inc"

# Search for movies containing "dangal"
curl "http://localhost:3000/movies/search?title=dangal"
```

#### Example Response:

```json
[
  {
    "id": 2,
    "title": "Interstellar",
    "rating": 8.5
  }
]
```

## Sample Data

The API comes pre-loaded with these movies:
- Inception (Rating: 9)
- Interstellar (Rating: 8.5)
- Dangal (Rating: 8.4)

## Technologies Used

- Node.js
- Express.js

## License

ISC
