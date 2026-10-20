import { useBooks } from "../../../../../hooks/useBooks";

function GenreCard({ genre }) {

    const { selectedGenre, setSelectedGenre } = useBooks();
    const activeGenreClass = 'bg-[#0077BC] text-white border-[#0077BC]';
    const inactiveGenreClass = 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700';
    return (
        <button
            onClick={() => setSelectedGenre(genre)}
            data-genre="all"
            className={`filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer ${selectedGenre === genre ? activeGenreClass : inactiveGenreClass}`}
        >
            {genre}
        </button>
    );
}

export default GenreCard;