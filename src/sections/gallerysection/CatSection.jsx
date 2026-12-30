import { NavLink } from "react-router-dom";

export default function CatSection(props) {
    

    return (
        <>

<section className="bg-gray-900 py-16 md:py-24 px-4">
  <div className="max-w-5xl mx-auto flex flex-col items-center justify-center text-center gap-8">


    <div className="text-white space-y-5">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
        Let's Make Your Event
        <span className="block text-yellow-400 mt-2">
          Extraordinary!
        </span>
      </h1>

      <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
        Whether it's a wedding, corporate function, conference, or
        special celebration, LIT Ushers is ready to make every guest
        feel welcome.
      </p>
    </div>


    <div>
      <NavLink
        to="/contact"
        className="inline-block bg-amber-200 hover:bg-amber-300
        text-indigo-950 font-semibold px-8 py-4 rounded-lg
        shadow-lg hover:shadow-purple-500/30
        transition-all duration-300 hover:scale-105"
      >
        Book Our Ushers →
      </NavLink>
    </div>

  </div>
</section>

        </>
    );
}
