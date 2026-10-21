import { useState } from 'react';
import HomePage from "../pages/HomePage";
import ShelfPage from "../pages/ShelfPage";

function Pages() {
    const [page, setPage] = useState("home");
    return (
        <>
            {page === 'home' && <HomePage onPageToggle={setPage} />}
            {page == "shelf" && <ShelfPage onPageToggle={setPage} />}
        </>
    );
}

export default Pages;