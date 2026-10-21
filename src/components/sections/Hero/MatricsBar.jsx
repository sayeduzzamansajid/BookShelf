import{ statsData} from '../../../data/data';

function MatricsBar() {
    return (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-6 pt-6 border-t border-neutral-800/80 w-full max-w-xl">
            {statsData.map((stat) => (
                <div key={stat.id} className={stat.id === 4 ? "hidden sm:block" : ""}>
                    <div
                        className={`font-display text-xl sm:text-2xl lg:text-3xl ${stat.color} tracking-tight`}
                    >
                        {stat.value}
                    </div>

                    <div className="font-mono-code text-[10px] sm:text-xs text-neutral-400 uppercase tracking-wider">
                        {stat.label}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MatricsBar;
