const BASE_URL = (import.meta.env.VITE_BASE_URL || 'http://localhost:4020/api').replace(/\/$/, '');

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
  return result;
}

export async function getOneBooks(bookId) {
  const url = `${BASE_URL}/books/${bookId}`;
  const res = await fetch(url);
  const result = await res.json();
  if (!res.ok) throw new Error('Failed to fetch books');
  return result;
}

// Genres API
export async function getGenres() {
  const res = await fetch(`${BASE_URL}/genres`);
  if (!res.ok) throw new Error('Failed to fetch genres');
  return res.json();
}

// Reading List API - geting reading list
export async function getReadingList() {
  const res = await fetch(`${BASE_URL}/reading-list`);
  if (!res.ok) throw new Error('Failed to fetch reading list');
  const result = await res.json();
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
    // console.log('Added Book:', res.data)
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
  return data;
}

// Reading List API - summery of reading list
export async function getReadingListSummary() {
  const res = await fetch(`${BASE_URL}/reading-list/summary`);
  const { data } = await res.json();
  if (!res.ok) throw new Error('Failed to fetch reading list summary');
  return data;
}
