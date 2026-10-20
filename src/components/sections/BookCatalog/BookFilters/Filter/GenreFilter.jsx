import { useBooks } from '../../../../../hooks/useBooks';
import GenreCard from './GenreCard';

function GenreFilter({ genres }) {
    const {selectedGenre,setSelectedGenre}= useBooks();
    // const selectedGenre = true;
    const activeGenreClass = 'bg-[#0077BC] text-white border-[#0077BC]';
    const inactiveGenreClass = 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700';
    return (
        <div className="mb-6">
            <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
                Category / Genre
            </label>
            <div className="flex flex-wrap gap-2" id="genre-filter-group">
                <button
                    data-genre="all"
                    onClick={()=>setSelectedGenre("all")}
                    className={`filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer ${selectedGenre === 'all' ? activeGenreClass : inactiveGenreClass
                        }`}
                >
                    All Genres
                </button>
                {
                    genres.map(genre => <GenreCard key={genre} genre={genre}  />)
                }
            </div>
        </div>
    );
}

export default GenreFilter;