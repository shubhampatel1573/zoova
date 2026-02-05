import Footer from "../Footer";
import Navbar from "../Navbar";
import ChooseUs from "./chooseus/chooseus";
import Hero from "./Hero";
import Services from "./services/Services";

export default function HomePage(){
    return(
        <>
        <Navbar/>
        <Hero/>
        <Services/>
        <ChooseUs/>
        <Footer/>
        </>
    )
}