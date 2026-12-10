import Navigation from "../components/navigation/Navigation";
import AboutHeader from "../sections/aboutsections/AboutHeader";
import WhyChoseUs from "../sections/aboutsections/WhyChoseUs";
import Footer from "../sections/Footer";
import CatSection from "../sections/gallerysection/CatSection";
import Hero from "../sections/Hero";
import ServicesLayOut from "../sections/services/ServicesLayOut";
import TestimonialsLayOut from "../sections/testimonials/TestimonialsLayOut";

export default function Home(props) {
    

    return (
        <>
        <Navigation/>
        <Hero/>
        <AboutHeader/>
        <ServicesLayOut/>
        <WhyChoseUs/>
        <CatSection/>
        <TestimonialsLayOut/>
        <Footer/>
        </>
    );
}
