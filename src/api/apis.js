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
//data structure 
// [
//     {
//         "id": 38,
//         "bookId": 47,
//         "progress": 0,
//         "addedAt": "2026-10-20 05:29:23",
//         "book": {
//             "id": 47,
//             "title": "Meditations",
//             "author": "Md Salahuddin",
//             "genre": "Philosophy",
//             "rating": 4.7,
//             "publishedYear": 2022,
//             "description": "The personal Stoic journals of the Roman Emperor on duty, self-discipline, and tranquility.",
//             "coverImage": "assets/images/books/book-47.svg",
//             "price": "$14.99"
//         }
//     },

// ]

// Reading List API - geting reading list
export async function getReadingList() {
  const res = await fetch(`${BASE_URL}/reading-list`);
  if (!res.ok) throw new Error('Failed to fetch reading list');
  return res.json();
}