import { NavLink } from "react-router-dom";

export default function AboutUs(props) {

  
  const points = ["Professionalism", "Punctuality", "Warm hospitality"];

  return (
    <section className="bg-gray-50 py-40">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-stretch">
        {/* Image: taller than the text on desktop */}
        <div className="">
          {/* Purple offset shape behind the image */}
          <img
            src="/images/image6.jpg"
            alt="LIT Ushers team at an event"
            className="w-full h-20 md:h-120 object-cover rounded-lg shadow-xl"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center gap-5">
          <h2 className="text-center md:text-2xl font-bold text-purple-600">
            About Us</h2>
            <h1 className="text-3xl md:text-4xl">Creating Memorable First Impressions.</h1>
          <p className="text-gray-600 text-lg">
            LIT Ushers provides reliable and professional ushering services that
            make events organized, welcoming, and memorable. From the moment
            guests arrive, our team greets them, guides them, seats them and
            looks after them, so hosts can enjoy their own occasion.
          </p>

          <div className="flex flex-row gap-6">
            {points.map((point) => (
              <p key={point} className="flex items-center gap-3 text-indigo-950 font-semibold">
                <i className="fa-solid fa-check text-purple-600"></i>
                <span>{point}</span>
              </p>
            ))}
          </div>
            <NavLink to="/about">
          <button className="mt-20 self-start bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded">
            Learn more
          </button>
          </NavLink>
        </div>
      </div>
    </section>
  );
}