import { useEffect, useRef, useState } from "react";
import { fetchPhotos } from "../../api";
import { NavLink } from "react-router-dom";
import SectionLayOut from "../../components/navigation/SectionLayOut";
import { ArrowBigRight } from "lucide-react";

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

                    <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((photo, index) => (
            <div key={photo.id} className={index === 0 ? "md:col-soan-2 rounded-2xl" : "overflow-hidden rounded-2xl"}>
              <NavLink to="/gallery">
              <img
                src={photo.image}
                alt={photo.title}
                className="aspect-square w-full md:h-48 object-cover transition-transform duration-500 hover:scale-110"
              />
              </NavLink>
            </div>
          ))}
          
          <div className="flex">
        <NavLink to="/gallery">
          <button className="mt-20 self-start bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded">
            View More → 
          </button>
          </NavLink>
</div>
</div>
</SectionLayOut>
    </>
  );
}
