const BASE_URL = 'http://localhost:4020/api';

// Books API
export async function getBooks(params={}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.genre) query.set('genre', params.genre);
  if (params.minRating) query.set('minRating', params.minRating);
  if (params.sort) query.set('sort', params.sort);

  const url = `${BASE_URL}/books${query.toString() ? '?' + query.toString() : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch books');
  return res.json();
}

// Genres API
export async function getGenres() {
  const res = await fetch(`${BASE_URL}/genres`);
  if (!res.ok) throw new Error('Failed to fetch genres');
  return res.json();
}