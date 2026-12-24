import { getMovie } from "./api.js";
import { getPrice } from "./render.js";

const movieDetails = document.querySelector("#movie-details");
const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#error-message");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

function createMovieDetails(movie) {
  const image = document.createElement("img");
  image.src = movie.image.url;
  image.alt = movie.image.alt || `Poster for ${movie.title}`;

  const info = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = movie.title;

  const facts = document.createElement("p");
  facts.classList.add("facts");
  facts.textContent = `${movie.genre} | ${movie.released} | Rating ${movie.rating}`;

  const description = document.createElement("p");
  description.textContent = movie.description;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = `${getPrice(movie)} kr`;

  info.append(title, facts, description, price);

  if (movie.onSale) {
    const oldPrice = document.createElement("p");
    oldPrice.classList.add("old-price");
    oldPrice.textContent = `Before: ${movie.price} kr`;
    info.append(oldPrice);
  }

  const buyButton = document.createElement("a");
  buyButton.href = "/checkout.html";
  buyButton.classList.add("button");
  buyButton.textContent = "Buy now";
  info.append(buyButton);

  movieDetails.append(image, info);
}

async function showMovie() {
  if (!id) {
    errorMessage.textContent =
      "No movie was chosen. Go to Movies and pick one.";
    loading.hidden = true;
    return;
  }

  try {
    const movie = await getMovie(id);
    document.title = `${movie.title} | Square Eyes`;
    createMovieDetails(movie);
  } catch (error) {
    errorMessage.textContent = error.message;
  } finally {
    loading.hidden = true;
  }
}

showMovie();
