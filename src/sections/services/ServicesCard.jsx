import { BriefcaseBusiness, Camera, Church, GraduationCap, Users } from "lucide-react";

export default function ServicesCard(props) {
  const services = [
    {
      title: "Kwanjula / Kuhingira",
      description:
        "We honor tradition with grace—ensuring guests are well received, guided, and seated with respect befitting cultural ceremonies.",
      icon: Users,
    },
    {
      title: "Weeding",
      description:
        "From church aisles to reception halls, our ushers ensure seamless coordination, elegance, and calm on your special day.",
      icon: Church,
    },
    {
      title: "Corporate & Conferences",
      description:
        "Professional guest handling for meetings, launches, summits, and conferences—first impressions matter.",
      icon: BriefcaseBusiness,
    },
    {
      title: "Religious Gatherings",
      description:
        "Ushering services for church services, conventions, crusades, and faith-based ceremonies.",
      icon: Church,
    },
    {
      title: "Private & Social Events",
      description:
        "Birthdays, anniversaries, graduations, and private celebrations handled with warmth and discretion.",
      icon: Users,
    },
    {
      title: "Sports Events",
      description:
        "Crowd guidance, VIP seating coordination, and orderly guest flow for tournaments and sports functions.",
      icon: Church,
    },
    {
      title: "Graduation Ceremonies",
      description:
        "Helping graduates, families, and visitors navigate graduation events.",
      icon: GraduationCap,
    },
  ];

  return (
    <>
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-lg shadow p-6 hover:shadow-xl"
          >
            <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center mb-4">
              <Icon size={25} className="text-white" />
            </div>
            <h1 className="text-xl font-semibold text-indigo-950 mb-2">
              {service.title}
            </h1>
            <p className="text-gray-600">{service.description}</p>
          </div>
        );
      })}
    </>
  );
}
