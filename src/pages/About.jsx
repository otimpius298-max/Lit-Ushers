import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import AboutHeader from "../sections/aboutsections/AboutHeader";
import WhyChoseUs from "../sections/aboutsections/WhyChoseUs";
import Footer from "../sections/Footer";
import CatSection from "../sections/gallerysection/CatSection";

export default function About(props) {
    

    return (
        <>
        
        <Navigation/>
        <PagesHero title="ABOUT US" bgimage="background1" description="Creating Memorial" spandescription="First Impression" aboutHero="Who we are, what we do"/>
        <AboutHeader/>
        <WhyChoseUs/>
        <CatSection/>
        <Footer/>
        </>
    );
}
