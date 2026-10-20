
function GenreCard({ genre }) {
    // console.log(genre);
    return (
        <button
            data-genre="all"
            className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-[#0077BC] text-white border-[#0077BC]"
        >
            {genre}
        </button>
    );
}

export default GenreCard;