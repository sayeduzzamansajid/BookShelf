import BookCatalog from "../components/sections/BookCatalog/BookCatalog";
import Footer from "../components/sections/Footer/Footer";
import Header from "../components/sections/Header/Header";
import Hero from "../components/sections/Hero/Hero";


function HomePage(props) {
    return (
        <>
            <Header {...props} />
            <Hero {...props}/>
            <BookCatalog />
            <Footer />
        </>
    );
}

export default HomePage;