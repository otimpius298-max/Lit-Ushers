import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import Footer from "../sections/Footer";
import ServicesLayOut from "../sections/services/ServicesLayOut";

export default function Services(props) {
  return (
    <>
      <Navigation />
      <PagesHero
        title="OUR SERVICES"
        bgimage="background4"
        description="Hospitality for"
        spandescription="every occasion"
        aboutHero="Six ushering services, each delivered with warmth, order and polish."
      />
      <ServicesLayOut />
      <Footer />
    </>
  );
}
