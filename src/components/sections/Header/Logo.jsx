
function Logo() {
    return (
        <a
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div
                className="w-9 h-9 sm:w-11 sm:h-11 bg-[#0077BC] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#0077BC]/30 group-hover:scale-105 transition-transform"
            >
                <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    <path d="M6 6h10" />
                    <path d="M6 10h10" />
                    <path d="M6 14h6" />
                </svg>
            </div>
            <div>
                <span
                    className="font-display text-xl sm:text-2xl tracking-tight text-white block uppercase"
                >
                    BOOK<span className="text-[#0077BC]">SHELF</span>
                </span>
                <span
                    className="font-mono-code text-[9px] sm:text-[10px] tracking-widest text-[#009866] uppercase font-bold block -mt-1"
                >
                    EXP-EDITION B5
                </span>
            </div>
        </a>
    );
}

export default Logo;