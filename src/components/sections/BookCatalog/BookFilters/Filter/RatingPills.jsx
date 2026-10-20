
function RatingPills({rating}) {
    const selectedRating = false;
    return (
        <button
            type="button"
            data-rating={rating.value}
            // onClick={() => setSelectedRating(rating.value)}
            className={`filter-rating w-full text-left px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer flex items-center justify-between ${selectedRating === rating.value
                    ? "bg-[#0077BC] text-white border-[#0077BC]"
                    : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                }`}
        >
            <span
                className={
                    rating.value !== 0
                        ? "flex items-center gap-1 text-amber-400"
                        : ""
                }
            >
                {rating.label}
            </span>

            <span>{rating.text}</span>
        </button>
    );
}

export default RatingPills;