import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import Footer from "../sections/Footer";
import FAQ from "../sections/services/FAQ.jsx";
import ServicesLayOut from "../sections/services/ServicesLayOut";
import Steps from "../sections/services/Steps";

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
      <Steps/>
      <FAQ/>
      <Footer />
    </>
  );
}
