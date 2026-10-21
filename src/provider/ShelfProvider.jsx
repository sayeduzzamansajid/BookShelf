import { useState, useEffect, useCallback, useMemo } from 'react';

import {
    getReadingList,
    addToReadingList,
    removeFromReadingList,
    updateReadingProgress,
} from '../api';
import { showToast } from '../components/ToastContainer';
import { ShelfContext } from '../context/ShelfContext';


function computeSummary(items) {
    const total = items.length;
    const reading = items.filter(i => i.progress > 0 && i.progress < 100).length;
    const completed = items.filter(i => i.progress === 100).length;
    return { totalBooks: total, currentlyReading: reading, completedBooks: completed };
}

export function ShelfProvider({ children }) {
    const [shelfItems, setShelfItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch initial shelf items
    const fetchShelf = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getReadingList();
            setShelfItems(data.data || []);
        } catch (err) {
            setError(err.message || 'Failed to load reading shelf');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const initFetch = async () => {
            await fetchShelf();
        }
        initFetch();
    }, [fetchShelf]);

    // Fast book presence lookup
    const shelfBookIds = useMemo(() => new Set(shelfItems.map(i => i.bookId)), [shelfItems]);

    const isBookInShelf = useCallback((bookId) => {
        return shelfBookIds.has(bookId);
    }, [shelfBookIds]);

    // Compute metrics
    const summary = useMemo(() => computeSummary(shelfItems), [shelfItems]);
    const shelfCount = shelfItems.length;

    // Toggle book in shelf (Add or Remove)
    const toggleShelf = useCallback(async (book) => {
        const existingItem = shelfItems.find(i => i.bookId === book.id);
        if (existingItem) {
            // Optimistically remove from state
            setShelfItems(prev => prev.filter(i => i.id !== existingItem.id));
            try {
                await removeFromReadingList(existingItem.id);
                showToast(`"${book.title}" removed from your shelf.`, 'info');
            } catch {
                // Rollback on error
                setShelfItems(prev => [...prev, existingItem]);
                showToast('Failed to remove book from shelf.', 'error');
            }
        } else {
            try {
                await addToReadingList(book.id);
                // Refresh to get full populated book record
                await fetchShelf();
                showToast(`"${book.title}" added to your shelf!`, 'success');
            } catch {
                showToast('Failed to add book to shelf.', 'error');
            }
        }
    }, [shelfItems, fetchShelf]);

    // Update reading progress (0, 25, 50, 75, 100)
    const updateProgress = useCallback(async (readingId, progress) => {
        const originalItems = shelfItems;
        setShelfItems(prev =>
            prev.map(item => item.id === readingId ? { ...item, progress } : item)
        );
        try {
            await updateReadingProgress(readingId, progress);
            showToast(`Reading progress updated to ${progress}%!`, 'success');
        } catch {
            setShelfItems(originalItems);
            showToast('Failed to update progress.', 'error');
        }
    }, [shelfItems]);

    // Remove from shelf page directly by readingId
    const removeFromShelf = useCallback(async (readingId) => {
        const item = shelfItems.find(i => i.id === readingId);
        const originalItems = shelfItems;
        setShelfItems(prev => prev.filter(i => i.id !== readingId));
        try {
            await removeFromReadingList(readingId);
            showToast(item ? `"${item.book.title}" removed from your shelf.` : 'Book removed from shelf.', 'info');
        } catch {
            setShelfItems(originalItems);
            showToast('Failed to remove book from shelf.', 'error');
        }
    }, [shelfItems]);

    const value = {
        shelfItems,
        shelfCount,
        isBookInShelf,
        summary,
        loading,
        error,
        toggleShelf,
        updateProgress,
        removeFromShelf,
        fetchShelf,
    };

    return (
        <ShelfContext.Provider value={value}>
            {children}
        </ShelfContext.Provider>
    );
}