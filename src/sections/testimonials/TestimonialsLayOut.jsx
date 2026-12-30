import { Hourglass, House, MonitorSpeaker, QuoteIcon } from "lucide-react";
import SectionLayOut from "../../components/navigation/SectionLayOut";

const testimonials = [
  {
    name: "Otim Pius",
    title: "Mr.",
    description:
      "“Our wedding guests were greeted warmly and seated without any fuss. The team made the day feel effortless.”",
    review: "Wedding-review",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Okello Peter",
    title: "Mr.",
    description:
      "“Polished, punctual and professional. Our conference registration ran smoothly from start to finish.”",
    review: "Corporate Conference-review",
    image: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Mary Joan",
    title: "Mrs.",
    description:
      "“The ushers handled a full congregation with grace and kindness. We will book again.”",
    review: "Church Service-review",
    image: "https://i.pravatar.cc/100?img=44",
  },
];

export default function TestimonialsLayOut() {
  return (
    <SectionLayOut title="Testimonials" description="What Our Clients Say!">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((test) => (
          <div
            key={test.name}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
          >
            <div className="text-purple-600 mb-5">
              {/* <Hourglass size={25}/> */}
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
                <p className="text-sm text-purple-600">{test.review}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayOut>
  );
}