import { BriefcaseBusiness, Camera, Church, GraduationCap, Users } from "lucide-react";

export default function ServicesCard(props) {
  const services = [
    {
      title: "Kwanjula / Kuhingira",
      description:
        "We honor tradition with grace-ensuring guests are well received, guided, and seated with respect befitting cultural ceremonies.",
      icon: Users,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFrwzIpDeuLruU5-t1Ni_7VdYuaPFu98GRY81t2U2xKpVb9dY6AQ_Ytm8k&s=10"
    },
    {
      title: "Weddings",
      description:
        "From church aisles to reception halls, our ushers ensure seamless coordination, elegance, and calm on your special day.",
      icon: Church,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScywS39Vuu3Aj6Bg37wCTUCvljwXW_yCvpz0s1IyifiA&s"
    },
    {
      title: "Corporate & Conferences",
      description:
        "Professional guest handling for meetings, launches, summits, and conferences-first impressions matter.",
      icon: BriefcaseBusiness,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtdKtlqGgx7kxgRnaFf3zlD6yCvFeMT45eK1vlWgeayQMF7r_GgaiguYBm&s=10"
    },
    {
      title: "Religious Gatherings",
      description:
        "Ushering services for church services, conventions, crusades, and faith-based ceremonies.",
      icon: Church,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-xtPr5u9WD0eWn_TxUjws37MsXk9mK6mcOx8LeAVN3uTq9vSDZ-xaEEE&s"
    },
    {
      title: "Private & Social Events",
      description:
        "Birthdays, anniversaries, graduations, and private celebrations handled with warmth and discretion.",
      icon: Users,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsUonv4xBSB2YCwQLoSJWyAClSBYO-lWJdHJhBFnWODw&s"
    },
    {
      title: "Sports Events",
      description:
        "Crowd guidance, VIP seating coordination, and orderly guest flow for tournaments and sports functions.",
      icon: Church,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-_BQJhM6KU9JiT_jtyOxOE7xMWdL62WSMgizypHT6TA&s=10"
    },
    {
      title: "Graduation Ceremonies",
      description:
        "Helping graduates, families, and visitors navigate graduation events.",
      icon: GraduationCap,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU2Ee4VaAmYA13ee2YeYs-kNZtRnOSfeGAu_Oh8z08X3eoSNBmLm3rTpQ&s"
    },
  ];

  return (
    <>
    <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <div
            key={index}
            style={{backgroundImage: `url(${service.url})`}}
            className="relative bg-w border rounded shadow p-6 hover:shadow-xl"
          >
            <div className="bg-black/70 absolute inset-0"></div>
            <div className="relative z-10">
            {/* <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4"> */}
              {/* <Icon size={20} className="text-white" /> */}
            {/* </div> */}
            
            <h1 className="text-xl font-semibold mt-10 text-white mb-2">
              {service.title}
            </h1>
            <p className="text-white">{service.description}</p>
          </div>
          </div>
        );
      })}
      </div>
    </>
  );
}
