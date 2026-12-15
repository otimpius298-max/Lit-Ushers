import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import Form from "../sections/contactsection/Form";
import Footer from "../sections/Footer";

export default function Appointment(props) {
    

    return (
        <>
        <Navigation/>
        <PagesHero title="About us" bgimage="background3" description="Creating Memorial" spandescription="First Impression" aboutHero="Who we are, what we do"/>
        <Form/>
        <Footer/>
        </>
    );
}
