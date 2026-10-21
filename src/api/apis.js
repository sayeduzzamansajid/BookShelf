const BASE_URL = 'http://localhost:4020/api';

// Books API
export async function getBooks(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.genre) query.set('genre', params.genre);
  if (params.minRating) query.set('minRating', params.minRating);
  if (params.sort) query.set('sort', params.sort);

  const url = `${BASE_URL}/books${query.toString() ? '?' + query.toString() : ''}`;
  const res = await fetch(url);
  const result = await res.json();
  if (!res.ok) throw new Error('Failed to fetch books');
  // console.log(result.data);
  // console.log(`total book get: ${result.count}`);
  return result;
}

export async function getOneBooks(bookId) {
  const url = `${BASE_URL}/books/${bookId}`;
  const res = await fetch(url);
  const result = await res.json();
  if (!res.ok) throw new Error('Failed to fetch books');
  // console.log(result.data);
  // console.log(`book get: ${result}`);
  return result;
}

// Genres API
export async function getGenres() {
  const res = await fetch(`${BASE_URL}/genres`);
  if (!res.ok) throw new Error('Failed to fetch genres');
  return res.json();
}
// data structure - get reading list array of obj 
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
  const result = await res.json();
  // console.log(`Listed total Books: ${result.count}`);
  result.data.forEach(item => {
    // console.log(`${item.book.title} — Progress: ${item.progress}%`);
  });
  return result;
}

// Reading List API - adding reading list
export async function addToReadingList(bookId) {
  const res = await fetch(`${BASE_URL}/reading-list`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookId, progress: 0 }),
  });
  if (!res.ok) throw new Error('Failed to add book to reading list');
  if (res.status === 201) {
    // console.log('Added Book:', res.data);
  } else {
    console.error('failed to add book:', res.message);
  }
  return res.json();
}


// Reading List API - remove book reading list
export async function removeFromReadingList(readingId) {
  const res = await fetch(`${BASE_URL}/reading-list/${readingId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to remove book from reading list');
  const result = await res.json();
  // console.log(result.message);
  return result;
}


// Reading List API - update reading progress
export async function updateReadingProgress(readingId, progress) {
  const res = await fetch(`${BASE_URL}/reading-list/${readingId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ progress }),
  });

  if (!res.ok) throw new Error('Failed to update reading progress');
  const { data } = await res.json();
  // console.log('Progress updated:', data);
  return data;
}

// Reading List API - summery of reading list
export async function getReadingListSummary() {
  const res = await fetch(`${BASE_URL}/reading-list/summary`);
  const { data } = await res.json();
  // console.log(`Toatal Shelf Book: ${data.totalBooks}`);
  // console.log(`Reading: ${data.currentlyReading}`);
  // console.log(`Completed: ${data.completedBooks}`);
  if (!res.ok) throw new Error('Failed to fetch reading list summary');
  return data;
}
