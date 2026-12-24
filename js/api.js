const API_URL = "https://v2.api.noroff.dev/square-eyes";

export async function getMovies() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load the movies. Please try again later.");
  }

  const json = await response.json();
  return json.data;
}

export async function getMovie(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Could not find this movie. Please go back and try again.");
  }

  const json = await response.json();
  return json.data;
}
