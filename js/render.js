export function getPrice(movie) {
  if (movie.onSale) {
    return movie.discountedPrice;
  }

  return movie.price;
}

export function createMovieCard(movie) {
  const card = document.createElement("a");
  card.href = `/product.html?id=${movie.id}`;
  card.classList.add("movie-card");

  const image = document.createElement("img");
  image.src = movie.image.url;
  image.alt = movie.image.alt || `Poster for ${movie.title}`;

  const title = document.createElement("h2");
  title.textContent = movie.title;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = `${getPrice(movie)} kr`;

  card.append(image, title, price);

  if (movie.onSale) {
    const sale = document.createElement("p");
    sale.classList.add("sale");
    sale.textContent = "On sale";
    card.append(sale);
  }

  return card;
}
