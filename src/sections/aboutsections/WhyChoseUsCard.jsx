import { SquareTextAlignBottomCenterIcon, TrainHighSpeed } from "lucide-react";
import { BiSolidInstitution } from "react-icons/bi";
import { GiSkills } from "react-icons/gi";

export default function WhyChoseUsCard(props) {
      const choseus = [
        {
          title: "Trained Professionals",
          description:
            "Our team is thoroughly trained in hospitality, event management, and guest relations.",
            icon: TrainHighSpeed,
        },
        {
          title: "Extensive Experience",
          description:
            "With years of experience, we've successfully managed events of varying scales and complexities.",
            icon: GiSkills
        },
        {title: "Customized Solutions",
            description: "We tailor our services to meet the unique needs and requirements of your event.",
            icon: BiSolidInstitution
        },
        {
            title: "Attention to Detail",
            description: "From coordination to execution, we ensure every detail is handled with precision and care.",
            icon: SquareTextAlignBottomCenterIcon
        }
      ];
    

    return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      {choseus.map((text, index) => {
        const Icon = text.icon;
        return (
          <div
            key={index}
            className="shadow p-6 hover:shadow-lg"
          >
            <Icon size={25} className="text-purple-600 mb-3" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {text.title}
            </h3>
            <p className="text-white">{text.description}</p>
          </div>
        );
      })}
    </div> 
    );
}
