import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import ContactCard from "../sections/contactsection/ContactCard";
import Form from "../sections/contactsection/Form";
import ReachUs from "../sections/contactsection/ReachUs";
import Footer from "../sections/Footer";

export default function Contact(props) {
  return (
    <>
      <Navigation />
      <PagesHero
        title="CONTACT US"
        bgimage="background2"
        description="Lets plan your"
        spandescription="welcome"
        aboutHero="Call, message us on WhatsApp or send an inquiry. We reply quickly."
      />
      <ContactCard/>
      <Footer />
    </>
  );
}
