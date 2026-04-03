const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const moviesContainer = document.getElementById("movies-container");


const API_KEY = "1b7dd92054106892a2554828e05f873a";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchMovies(query);
  } else {
    alert("Please enter a movie name!");
  }
});

async function fetchMovies(query) {
  const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    moviesContainer.innerHTML = "";

    if (data.results && data.results.length > 0) {
      data.results.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
          <a href="https://www.themoviedb.org/movie/${movie.id}" target="_blank" style="text-decoration: none; color: inherit;">
            <img src="${movie.poster_path ? IMG_BASE + movie.poster_path : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p><strong>Release:</strong> ${movie.release_date || "N/A"}</p>
            <p><strong>Rating:</strong> ⭐ ${movie.vote_average || "N/A"}</p>
            <p>${movie.overview ? movie.overview.substring(0, 100) + "..." : "No description available."}</p>
          </a>
        `;

        moviesContainer.appendChild(card);
      });
    } else {
      moviesContainer.innerHTML = `<p>No movies found!</p>`;
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
    moviesContainer.innerHTML = `<p>Something went wrong. Try again!</p>`;
  }
}