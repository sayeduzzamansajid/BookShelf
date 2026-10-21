import { ratings } from '../../../../../data/data';
import RatingPills from './RatingPills';

function RatingFilter() {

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