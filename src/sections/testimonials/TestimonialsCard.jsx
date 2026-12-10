import { Quote, StarCheckIcon } from "lucide-react";

export default function TestimonialsCard({test}) {
    

    return (
       <>

      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">

        <Quote size={35} className="text-purple-500 mb-5" />

        <div className="flex gap-1 text-yellow-500 mb-5">
          {[1, 2, 3, 4, 5].map((star) => (
            <StarCheckIcon key={star} size={18} fill="currentColor" />
          ))}
        </div>

        <p className="text-gray-600 leading-relaxed mb-7">
          {test.description}
        </p>

        <div className="flex items-center gap-4 border-t pt-5">
          <img
            src={test.image}
            alt={test.name}
            className="w-14 h-14 rounded-full object-cover"
          />

          <div>
            <h4 className="font-bold text-gray-900">
              {test.title} <span>{test.name}</span>
            </h4>
            <p className="text-sm text-purple-600">
              {test.review}
            </p>
          </div>
        </div>
      </div>
       
       </>
    );
}
