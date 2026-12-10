import { Icon, Quote, Star, StarCheck, StarCheckIcon } from "lucide-react";
import TestimonialsCard from "./TestimonialsCard";

export default function TestimonialsLayOut(props) {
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

  return (
    <>
      <section className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h3 className="text-purple-600 font-semibold uppercase tracking-widest text-sm mb-3">
              Testimonials
            </h3>

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
              What Our Clients Say!
            </h1>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Hear from clients who have trusted LIT Ushers to make their events
              welcoming, organized and memorable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map(test =><TestimonialsCard key={test.name} test={test}>
                    {test.name}
                </TestimonialsCard>
            )}
          </div>
        </div>
      </section>
      ```
    </>
  );
}
