import MyShelf from "../components/sections/MyShelf/MyShelf";

function ShelfPage({onPageToggle}) {
    return (
        <MyShelf onPageToggle={onPageToggle}/>
    );
}

export default ShelfPage;