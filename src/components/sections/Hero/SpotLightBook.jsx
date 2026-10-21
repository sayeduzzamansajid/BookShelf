import { useBooks } from '../../../hooks/useBooks';
import Loading from '../../common/Loading';
import SpotlightBookcard from './SpotlightBookcard';


function SpotLightBook() {

    const { sptloading } = useBooks();
    if (sptloading) {
        return <Loading message = "Loading SpotLight Book"/>
    }
    return (
        <div className="lg:col-span-5 w-full">
            <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* <!-- Glow background --> */}
                <div className="absolute -inset-1 bg-linear-to-r from-[#0077BC] to-[#009866] rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-1000"></div>

                <div className="relative bg-[#111111]/90 backdrop-blur-xl border border-neutral-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-hidden">

                   <SpotlightBookcard />
            
                </div>
            </div>
        </div>
    );
}

export default SpotLightBook;