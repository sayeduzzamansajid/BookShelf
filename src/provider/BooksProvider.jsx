import { useEffect, useState, useCallback } from 'react';
import { getBooks, getGenres } from '../api/apis';
import { BooksContext } from '../context/BooksContext';
import sortBooksList from '../utils/sortBookList';


export default function BooksProvider({ children }) {
    //loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // All and displayed book lists
    const [allBooks, setAllBooks] = useState([]);
    const [sortedBooks, setSortedBooks] = useState([]);

    // Genres from server state
    const [genres, setGenres] = useState([]);

    //sorting, filter, others states
    const [sortby, setSortby] = useState('newest');



    // Fetch All books from API 
    const fetchAllBooks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const params = {};
            const data = await getBooks(params);
            const fetchedBooks = data.data || [];
            setAllBooks(fetchedBooks);
            setSortedBooks(fetchedBooks);

        } catch (err) {
            setError(err.message || 'Failed to fetch books. Ensure the backend is running on port 4020.');
        } finally {
            setLoading(false);
        }
    }, []);

    //useEffect for fetching all Books at once 

    useEffect(() => {
        const initFetch = async () => {
            await fetchAllBooks();
        };
        initFetch();
    }, [fetchAllBooks]);

    // Fetch available genres once on mount
    useEffect(() => {
        getGenres()
            .then(data => setGenres(data.data || []))
            .catch(() => { });
    }, []);


    // Spotlight pick (first sorted book)
    const spotlightBook = sortedBooks.length > 0 ? sortedBooks[0] : null;

    const value = {
        allBooks, 
        sortedBooks, setSortedBooks,
        genres,
        loading,
        error,
        spotlightBook,
        sortby, setSortby
    };

    return (
        <BooksContext.Provider value={value}>
            {children}
        </BooksContext.Provider>
    );
}