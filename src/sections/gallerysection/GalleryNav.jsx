export default function GalleryNav(props) {
  const { onFilter, category, onChange } = props;

  return (
    <div>
      <div className="text-center mb-8 px-4">
        <h3 className="text-gray-900 font-bold uppercase text-3xl md:text-3xl mb-3">
          Our Gallery
        </h3>
        <p className="text-gray-900 text-sm md:text-base mt-4 max-w-xl mx-auto">
          A look at some of the events we have been proud to be part of.
        </p>
      </div>

      <div className="mb-6 px-4 flex flex-col gap-4 md:flex-row md:items-end">
        <div className="w-full md:w-1/2">
          <label
            htmlFor="searchInput"
            className="block text-gray-700 font-semibold mb-1"
          >
            Search
          </label>
          <input
            onChange={(e) => onChange(e.target.value)}
            id="searchInput"
            type="text"
            placeholder="Search photos..."
            className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 hover:border-purple-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div className="w-full md:w-1/2">
          <label
            htmlFor="eventType"
            className="block text-gray-700 font-semibold mb-1"
          >
            Event Type
          </label>
          <select
            onChange={(e) => onFilter(e.target.value)}
            name="eventType"
            id="eventType"
            className="w-48 md:w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-700 hover:border-purple-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
          >
            {category.map((cat) =><option key={cat} value={cat}>{cat}</option>)}
            

          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8 md:mb-10 px-4 overflow-x-auto">
       
          {category.map((name) =>(<button
            onClick={() =>onFilter(name)}
            key={name}
            className="px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold border bg-white text-gray-700 border-gray-300 hover:border-purple-400 capitalize"
          >
            {name}
          </button>))}
      </div>
    </div>
  );
}
