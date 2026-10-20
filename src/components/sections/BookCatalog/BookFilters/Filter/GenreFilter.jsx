import GenreCard from './GenreCard';

function GenreFilter({ genres }) {
    return (
        <div className="mb-6">
            <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
                Category / Genre
            </label>
            <div className="flex flex-wrap gap-2" id="genre-filter-group">
                <button
                    data-genre="all"
                    className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-[#0077BC] text-white border-[#0077BC]"
                >
                    All Genres
                </button>
                {
                    genres.map(genre => <GenreCard key={genre} genre={genre} />)
                }
            </div>
        </div>
    );
}

export default GenreFilter;