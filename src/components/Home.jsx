import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";
import TextHighlights from "./TextHighlights.jsx"
import "../style.css";
function Home(){

    return(
        <>
        
        <h1>This is home page</h1>
        <Header/>
        <Content/>
        <TextHighlights/>
        <Footer/>
        
        </>
    )
}
export default Home;