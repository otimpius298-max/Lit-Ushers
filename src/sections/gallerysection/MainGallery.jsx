import { useEffect, useRef, useState } from "react";
import { fetchPhotos } from "../../api";
import { NavLink } from "react-router-dom";
import SectionLayOut from "../../components/navigation/SectionLayOut";

export default function MainGallery(props) {
  const [gallery, setGallery] = useState([]);
  useEffect(() => {
    fetchPhotos().then((res) => {
      setGallery(res);
    });
  }, []);

  return (
    <>
     <SectionLayOut
        title="Our Gallery"
        description="Projects we Handled in Gallery">

          
          {gallery.map((photo, index) => (
            <div key={photo.id} className={index === 0 ? "md:col-soan-2 rounded-2xl" : "overflow-hidden rounded-2xl"}>
              <img
                src={photo.image}
                alt={photo.title}
                className="aspect-square w-full md:h-48 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}


</SectionLayOut>
    </>
  );
}
