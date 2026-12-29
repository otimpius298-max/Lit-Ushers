import Navigation from "../components/navigation/Navigation";
import PagesHero from "../components/navigation/PagesHero";
import Footer from "../sections/Footer";
import BookSection from "../sections/gallerysection/BookSection";
import GalleryLayOut from "../sections/gallerysection/GalleryLayOut";

export default function Gallery(props) {
  return (
    <>
      <Navigation />
      <PagesHero
        title="OUR GALLERY"
        bgimage="background3"
        description="Moments of"
        spandescription="Welcome"
        aboutHero="A look at the weddings, conferences, services and celebrations where LIT Ushers makes every guest feel at home."
      />
      <GalleryLayOut />
      <BookSection/>
      <Footer />
    </>
  );
}
