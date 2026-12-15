export default function PagesHero(props) {
  const { title, bgimage, description, spandescription, aboutHero } = props;

  const backgrounds = {
    background1: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScywS39Vuu3Aj6Bg37wCTUCvljwXW_yCvpz0s1IyifiA&s",
    background2: "/images/image3.jpg",
    background3: "/images/image4.jpg",
    background4: "/images/image5.jpg",
  };

  const bg = backgrounds[bgimage] || "/images/image1.jpg";

  return (
    <div
      style={{ backgroundImage: `url(${bg})` }}
      className="relative bg-cover bg-center py-20 md:py-32 px-4"
    >
      <div className="bg-black/40 absolute inset-0"></div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-sm md:text-base font-semibold tracking-widest text-purple-400 mb-4">
          {title}
        </h1>

        <div>
          <p className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-tight">
            {description}{" "}
            <span className="text-purple-500">{spandescription}</span>
          </p>
        </div>

        <p className="mt-6 text-base md:text-xl text-gray-300">
          {aboutHero}
        </p>
      </div>
    </div>
  );
}