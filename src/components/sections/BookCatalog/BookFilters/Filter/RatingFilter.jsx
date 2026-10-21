import RatingPills from './RatingPills';

function RatingFilter() {

    const ratings = [
        { id: 1, value: '0', label: 'Any Rating', display: 'All' },
        { id: 2, value: '4.8', label: '★ ★ ★ ★ ★', display: '4.8+ Stars', amber: true },
        { id: 3, value: '4.6', label: '★ ★ ★ ★ ☆', display: '4.6+ Stars', amber: true },
    ];


    return (
        <div className="mb-6">
            <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
                Minimum Rating
            </label>
            <div className="space-y-2">

                {
                    ratings.map((rating) => <RatingPills key={rating.id} rating={rating} />)
                }

            </div>
        </div>
    );
}

export default RatingFilter;