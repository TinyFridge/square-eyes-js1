import { getMovies } from "./api.js";
import { createMovieCard } from "./render.js";

const movieList = document.querySelector("#movie-list");
const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#error-message");

async function showMovies() {
  try {
    const movies = await getMovies();

    movies.forEach(function (movie) {
      const card = createMovieCard(movie);
      movieList.append(card);
    });
  } catch (error) {
    errorMessage.textContent = error.message;
  } finally {
    loading.hidden = true;
  }
}

showMovies();
