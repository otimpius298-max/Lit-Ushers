import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import Footer from "../sections/Footer";
import CatSection from "../sections/gallerysection/CatSection";
import TestimonialsLayOut from "../sections/testimonials/TestimonialsLayOut";

export default function Testimonials(props) {
  return (
    <>
      <Navigation />
      <PagesHero
        title="TESTIMONIALS"
        bgimage="background5"
        description="What our"
        spandescription="clients say"
        aboutHero="Kind words from hosts who trusted us with their guests."
      />
      <TestimonialsLayOut />
      <CatSection/>
      <Footer />
    </>
  );
}
