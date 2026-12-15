import { useEffect, useRef, useState } from "react";
import { fetchPhotos } from "../../api";
import GalleryNav from "./GalleryNav";
import GalleryCard from "./GalleryCard";
import MainGallery from "./MainGallery";

export default function GalleryLayOut(props) {
  const fullGalleryData = useRef(null);
  const [galleryPhoto, setGalleryPhoto] = useState([]);
  const [category, setCategory] = useState([]);
  useEffect(() => {
    fetchPhotos().then((res) => {
      setGalleryPhoto(res);
      fullGalleryData.current = res;
      setCategory(["All", ...new Set(res.map((photo) => photo.category))]);
    });
  }, []);

  const handleFilter = (filterValue) => {
    if (filterValue === "All") {
      setGalleryPhoto(fullGalleryData.current);
      return;
    }
    const filteredPhotos = fullGalleryData.current.filter(
      (photo) => photo.category === filterValue,
    );
    setGalleryPhoto(filteredPhotos)
  };

  const handleChange = (searchValue) => {
    const filteredPhotos = fullGalleryData.current.filter((photo) => {
      const value = searchValue.toLowerCase();

      return photo.category.toLowerCase().includes(value);
    });
    setGalleryPhoto(filteredPhotos);
  };

  useEffect(() => {
    console.log(galleryPhoto);
  }, [galleryPhoto]);

  return (
    <>
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* <GalleryNav
            category={category}
            onChange={handleChange}
            onFilter={handleFilter}
          /> */}
          <GalleryCard photos={galleryPhoto} />
        </div>
      </section>
    </>
  );
}
