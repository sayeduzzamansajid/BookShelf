import Footer from "../components/sections/Footer";
import Header from "../components/sections/Header/Header";
import Hero from "../components/sections/Hero";
import Main from "../components/sections/Main";


function HomePage(props) {
    return (
        <>
            <Header {...props} />
            <Hero />
            <Main />
            <Footer />
        </>
    );
}

export default HomePage;