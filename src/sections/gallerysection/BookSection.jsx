import { Link } from "react-router-dom";

export default function BookSection() {
  return (
    <div className="flex justify-center m-10 mb-20 col-span-full">
      <div className="bg-indigo-950 max-w-3xl rounded-4xl p-10 text-center text-white">
        <h1 className="text-4xl font-serif mb-2">
          Want your event featured here?
        </h1>
        <p className="font-serif">
          Tell us about your date and we will make your guests' first
          impression a lasting one.
        </p>
        <Link
          to="/contact"
          className="font-bold inline-block mt-5 py-3 px-6 rounded bg-purple-600 hover:bg-blue-700 transition duration-300"
        >
          Book Our Ushers
        </Link>
      </div>
    </div>
  );
}