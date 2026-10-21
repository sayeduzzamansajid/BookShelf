import HeroContent from './HeroContent';
import MatricsBar from './MatricsBar';
import SpotLightBook from './SpotLightBook';


function Hero({ onPageToggle }) {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-[#111111] via-[#0E0E0E] to-[#0A0A0A] border-b border-neutral-800 py-10 sm:py-14 lg:py-20">
            {/* <!-- Ambient Glow & Tech Grid --> */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(0,119,188,0.22),transparent)] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#009866]/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute inset-0 bg-[radial-gradient(#0077BC_1px,transparent_1px)] bg-size-[28px_28px] opacity-15 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                    {/* <!-- Left Column: Typography, Subtitle, Actions, Metrics --> */}
                    <div className="lg:col-span-7 flex flex-col items-start text-left">

                        <HeroContent onPageToggle={onPageToggle} />

                        {/* <!-- Quick Metrics Bar --> */}
                        <MatricsBar />

                    </div>

                    {/* <!-- Right Column: Interactive Featured Book Spotlight Card --> */}
                    <SpotLightBook />

                </div>
            </div>
        </section>
    );
}

export default Hero;