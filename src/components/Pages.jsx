import { useState } from 'react';
import HomePage from "../pages/HomePage";
import ShelfPage from "../pages/ShelfPage";
import { useBooks } from '../hooks/useBooks';

function Pages() {
    const { loading } = useBooks();
    const [page, setPage] = useState("home");
    if (loading) {
        return <div>Loading</div>;
    }
    return (
        <>
            {page === 'home' && <HomePage onPageToggle={setPage} />}
            {page == "shelf" && <ShelfPage onPageToggle={setPage} />}
        </>
    );
}

export default Pages;