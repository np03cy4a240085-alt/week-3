const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');
let allMovies = [];

// Render movies
function renderMovies(moviesToDisplay) {
    movieListDiv.innerHTML = '';
    if (moviesToDisplay.length === 0) {
        movieListDiv.innerHTML = '<p>No movies found.</p>';
        return;
    }
    moviesToDisplay.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.innerHTML = `
            <p><strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}</p>
            <button onclick="editMoviePrompt(${movie.id}, '${movie.title}', ${movie.year}, '${movie.genre}')">Edit</button>
            <button onclick="deleteMovie(${movie.id})">Delete</button>
        `;
        movieListDiv.appendChild(movieElement);
    });
}

// Fetch movies
function fetchMovies() {
    fetch(API_URL)
        .then(res => res.json())
        .then(movies => {
            allMovies = movies;
            renderMovies(allMovies);
        })
        .catch(err => console.error('Error fetching movies:', err));
}
fetchMovies();

// Search movies
searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    const filtered = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(term) ||
        movie.genre.toLowerCase().includes(term)
    );
    renderMovies(filtered);
});

// Add movie
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newMovie = {
        title: document.getElementById('title').value,
        genre: document.getElementById('genre').value,
        year: parseInt(document.getElementById('year').value)
    };
    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMovie)
    })
    .then(res => res.json())
    .then(() => {
        form.reset();
        fetchMovies();
    })
    .catch(err => console.error('Error adding movie:', err));
});

// Edit movie
function editMoviePrompt(id, currentTitle, currentYear, currentGenre) {
    const newTitle = prompt('Enter new Title:', currentTitle);
    const newYear = prompt('Enter new Year:', currentYear);
    const newGenre = prompt('Enter new Genre:', currentGenre);
    if (newTitle && newYear && newGenre) {
        const updatedMovie = { id, title: newTitle, year: parseInt(newYear), genre: newGenre };
        updateMovie(id, updatedMovie);
    }
}
function updateMovie(id, data) {
    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(() => fetchMovies())
    .catch(err => console.error('Error updating movie:', err));
}

// Delete movie
function deleteMovie(id) {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(() => fetchMovies())
        .catch(err => console.error('Error deleting movie:', err));
}