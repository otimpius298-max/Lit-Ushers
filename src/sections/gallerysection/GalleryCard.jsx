import { ChevronLeftIcon, ChevronsRightIcon, X } from "lucide-react";
import { useRef, useState } from "react";

export default function GalleryCard(props) {
  const { photos = [] } = props;
  const imgRef = useRef(0);
  const [activeImage, setActiveImage] = useState(photos[0]);
  const [open, setOpen] = useState(false);

  const handleNextImage = () => {
    const numberOfImages = photos.length;
    imgRef.current = imgRef.current + 1;
    if (imgRef.current > numberOfImages) imgRef.current = 0;
    setActiveImage(photos[imgRef.current]);
  };

  const handlePrevImage = () => {
    if (imgRef.current <= 0) imgRef.current = photos.length;
    imgRef.current = photos.length - 1;
    setActiveImage(photos[imgRef.current]);
  };

  return (
    <div>
      <div className="max-w-6xl mx-auto p-4 columns-1 sm:columns-2 lg:columns-3 gap-6">
      {/* <div className="grid grid-cols-1 lg:grid-col-3 md:px-12 md:grid-cols-4 gap-5"> */}
        {photos.map((photo) => (
          <div
            onClick={() => {
              setActiveImage(photo);
              setOpen(true);
            }}
            key={photo.id}
            style={{ cursor: "pointer" }}
            className="mb-4 overflow-hidden rounded-2xl break-inside-avoid"
          >
            <div className="flex justify-center group relative overflow-hidden rounded-xl">
            
              <img
                src={photo.image}
                alt={photo.category}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">{photo.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-red-500"
          >
            <X size={30} />
          </button>

          <button
            onClick={handlePrevImage}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white hover:bg-purple-600"
          >
            <ChevronLeftIcon size={30} />
          </button>

          <div className="flex w-full max-w-6xl flex-col items-center">
            <img
              src={activeImage.image}
              alt={activeImage.category}
              className="max-h-screen w-full rounded-lg object-contain"
            />
            <div className="text-center text-white">
              <p className="font-semibold capitalize">{activeImage.category}</p>
            </div>
          </div>

          <button
            onClick={handleNextImage}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white hover:bg-purple-600"
          >
            <ChevronsRightIcon size={30} />
          </button>
        </div>
      )}
    </div>
  );
}
