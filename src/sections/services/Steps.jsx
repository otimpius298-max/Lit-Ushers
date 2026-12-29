import { NavLink } from "react-router-dom";
import SectionLayOut from "../../components/navigation/SectionLayOut";

const steps = [
  { no: 1, title: "Tell us", description: "Share your date, venue and guest numbers." },
  { no: 2, title: "Plan", description: "We agree on team size, roles and dress code." },
  { no: 3, title: "Brief", description: "Ushers are briefed and arrive before guests do." },
  { no: 4, title: "Host", description: "We welcome, guide and seat, and you enjoy the day." },
];

export default function Steps() {
  return (
    <SectionLayOut
      className="bg-gray-50"
      title="HOW IT WORKS"
      description="Book us in these simple steps"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.no}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-purple-300"
            >
              <p className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-100 text-purple-700 text-lg font-bold transition group-hover:bg-purple-600 group-hover:text-white">
                {step.no}
              </p>
              <h3 className="mt-5 font-serif text-2xl font-bold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-gradient-to-r from-indigo-950 to-purple-900 px-6 py-12 text-center text-white">
          <h3 className="font-serif text-3xl font-bold">
            Ready to welcome your guests?
          </h3>
          <p className="mt-3 text-purple-200">
            Tell us about your event and we'll help you plan the right team.
          </p>
          <NavLink
            to="/bookAppointment"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
          >
            Book Now →
          </NavLink>
        </div>
      </div>
    </SectionLayOut>
  );
}