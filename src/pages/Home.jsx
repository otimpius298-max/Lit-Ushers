import { useEffect, useState } from "react";
import Navigation from "../components/navigation/Navigation";
import AboutHeader from "../sections/aboutsections/AboutHeader";
import WhyChoseUs from "../sections/aboutsections/WhyChoseUs";
import ContactCard from "../sections/contactsection/ContactCard";
import Footer from "../sections/Footer";
import CatSection from "../sections/gallerysection/CatSection";
import ServicesLayOut from "../sections/services/ServicesLayOut";
import TestimonialsLayOut from "../sections/testimonials/TestimonialsLayOut";
import Hero from "../components/navigation/Hero";
import MainGallery from "../sections/gallerysection/MainGallery";

export default function Home(props) {

    return (
        <>
        <Navigation/>
        <Hero/>
        <AboutHeader/>
        <ServicesLayOut/>
        <MainGallery/>        
        <WhyChoseUs/>
        <CatSection/>
        <TestimonialsLayOut/>
        <ContactCard/>
        <Footer/>
        </>
    );
}
