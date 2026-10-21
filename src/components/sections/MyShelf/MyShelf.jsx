import Footer from "../Footer/Footer";
import ShelfDashboard from "./ShelfDashboard/ShelfDashboard";
import ShelfHeader from "./ShelfHeader/ShelfHeader";


function MyShelf({onPageToggle}) {
    return (
        <div className="min-h-screen flex flex-col antialiased selection:bg-[#0077BC] selection:text-white overflow-x-hidden">
            <ShelfHeader onPageToggle={onPageToggle} />
            <ShelfDashboard onPageToggle={onPageToggle} />
            <Footer />
        </div>
    );
}

export default MyShelf;