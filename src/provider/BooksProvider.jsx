import { useCallback, useEffect, useState } from 'react';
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
    const [spotlightBook, setSpotlightBook] = useState(null);

    // Genres from server state
    const [genres, setGenres] = useState([]);

    //sorting, filter, others states
    const [sortby, setSortby] = useState('newest');
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [selectedRating, setSelectedRating] = useState('0');



    // Fetch All books from API 
    const fetchAllBooks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const params = {};
            if (selectedGenre && selectedGenre !== 'all') params.genre = selectedGenre;
            if (selectedRating && selectedRating !== '0') params.minRating = selectedRating;
            params.sort = 'newest';
            const data = await getBooks(params);
            const fetchedBooks = data.data || [];
            setAllBooks(fetchedBooks);
            if (fetchedBooks.length > 0) {
                const randomIndex = Math.floor(Math.random() * Math.min(fetchedBooks.length, 49));
                console.log("random index ",randomIndex);

                setSpotlightBook(fetchedBooks[randomIndex]);
            } else {
                setSpotlightBook(null);
            }

        } catch (err) {
            setError(err.message || 'Failed to fetch books. Ensure the backend is running on port 4020.');
        } finally {
            setLoading(false);
        }
    }, [selectedGenre, selectedRating]);

    //useEffect for fetching all Books at once 

    useEffect(() => {
        const initFetch = async () => {
            await fetchAllBooks();
        };
        initFetch();
    }, [fetchAllBooks]);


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
        setSelectedRating('0');
    }, []);


    // Spotlight pick (first sorted book)
    // const spotlightBook = sortedBooks.length > 0 ? sortedBooks[0] : null;

    // Random value generated once per provider mount
    // const [randomValue] = useState(() => Math.random());

    // Select random spotlight book
    // const spotlightBook = allBooks.length > 0
    //     ? allBooks[Math.floor(randomValue * allBooks.length)]
    //     : allBooks[Math.floor(randomValue)];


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


    };

    return (
        <BooksContext.Provider value={value}>
            {children}
        </BooksContext.Provider>
    );
}