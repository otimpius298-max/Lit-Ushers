import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

// Put your photos in the public/images folder and list them here
const slides = [
  "/images/image3.jpg",
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image4.jpg",
  "/images/image5.jpg",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Change slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background slideshow */}
      {slides.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          className={
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 " +
            (index === current ? "opacity-100" : "opacity-0")
          }
        />
      ))}

      {/* Dark overlay so the text is easy to read */}
      {/* <div className="absolute inset-0 bg-black/40" /> */}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
        <p className="tracking-widest text-sm md:text-base mb-4">
          ORCHID USHERS
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          WHERE <span className="text-purple-400">EXPERIENCE</span>
          <br />
          MEETS ELEGANCE
        </h1>

        <p className="mt-6 max-w-xl text-base md:text-lg">
          Creating unforgettable experiences through professionalism and
          dedication.
        </p>

        <div className="mt-8 flex gap-4">
          <NavLink
            to="/contact"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded"
          >
            Talk to us!
          </NavLink>
          <NavLink
            to="/about"
            className="border border-white hover:bg-white hover:text-black font-semibold px-6 py-3 rounded"
          >
            Read more
          </NavLink>
        </div>
      </div>
    </section>
  );
}
