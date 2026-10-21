import { useCallback, useEffect, useState, useRef } from 'react';
import { getBooks, getGenres, getOneBooks } from '../api/apis';
import { BooksContext } from '../context/BooksContext';
import sortBooksList from '../utils/sortBookList';


export default function BooksProvider({ children }) {
    //loading and error states
    const [loading, setLoading] = useState(true);
    const [sptloading, setSptLoading] = useState(true);
    const [error, setError] = useState(null);

    // All and displayed book lists
    const [allBooks, setAllBooks] = useState([]);
    const [sortedBooks, setSortedBooks] = useState([]);
    const [spotlightBook, setSpotlightBook] = useState(null);

    // Genres from server state
    const [genres, setGenres] = useState([]);

    //searchi sorting, filter, others states
    const [sortby, setSortby] = useState('newest');
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [selectedRating, setSelectedRating] = useState('any');
    const [searchTerm, setSearchTerm] = useState('');
    // Debounced search query
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const searchDebounceRef = useRef(null);

    useEffect(() => {
        if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 400);
        return () => clearTimeout(searchDebounceRef.current);
    }, [searchTerm]);



    // Fetch All books from API 
    const fetchAllBooks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const params = {};
            if (debouncedSearch) params.search = debouncedSearch;
            if (selectedGenre && selectedGenre !== 'all') params.genre = selectedGenre;
            if (selectedRating && selectedRating !== 'any') params.minRating = selectedRating;
            params.sort = 'newest';
            const data = await getBooks(params);
            const fetchedBooks = data.data || [];
            setAllBooks(fetchedBooks);
            

        } catch (err) {
            setError(err.message || 'Failed to fetch books. Ensure the backend is running on port 4020.');
        } finally {
            setLoading(false);
        }
    }, [selectedGenre, debouncedSearch, selectedRating]);

    //useEffect for fetching all Books at once 
    useEffect(() => {
        const initFetch = async () => {
            await fetchAllBooks();
        };
        initFetch();
    }, [fetchAllBooks]);

    // Fetch Spotlight books 
    const fetchSpotlightBook = useCallback(async () => {
        setSptLoading(true);
        try {
            const randomIndex = Math.floor(Math.random() * 50);

            const book = await getOneBooks(randomIndex);

            setSpotlightBook(book.data);
        } catch (err) {
            console.error("Failed to fetch spotlight book:", err);
        }
        finally{
            setSptLoading(false);
        }
    }, []);

    // Pick spotlight book only when BookProvider mounts
    useEffect(() => {
        const initFetch = async () => {
            await fetchSpotlightBook();
        };
        initFetch();
    }, [fetchSpotlightBook]);

    // Client-side sorting on books
    useEffect(() => {
        const initFetch = async () => {
            await setSortedBooks(sortBooksList(allBooks, sortby));
        };
        initFetch();

    }, [allBooks, sortby]);

    // Fetch available genres once on mount
    useEffect(() => {
        getGenres()
            .then(data => setGenres(data.data || []))
            .catch(() => { });
    }, []);


    // Reset filters helper
    const resetFilters = useCallback(() => {
        setSelectedGenre('all');
        setSelectedRating('any');
    }, []);

    


    const value = {
        allBooks, setAllBooks,
        sortedBooks, setSortedBooks,
        genres,
        loading,
        error,
        spotlightBook,
        sortby, setSortby,
        selectedGenre, setSelectedGenre,
        selectedRating, setSelectedRating,
        resetFilters,
        searchTerm, setSearchTerm,sptloading
    };

    return (
        <BooksContext.Provider value={value}>
            {children}
        </BooksContext.Provider>
    );
}