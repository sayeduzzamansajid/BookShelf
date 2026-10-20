import RatingPills from './RatingPills';

function RatingFilter() {

    const ratings = [
        { id: 1, value: 0, label: "Any Rating", text: "All" },
        { id: 2, value: 4.8, label: "★ ★ ★ ★ ★", text: "4.8+ Stars" },
        { id: 3, value: 4.6, label: "★ ★ ★ ★ ☆", text: "4.6+ Stars" },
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