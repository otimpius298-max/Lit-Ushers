import SectionLayOut from "../../components/navigation/SectionLayOut";
import ServicesCard from "./ServicesCard";

export default function ServicesLayOut(props) {
  return (
    <>
      <SectionLayOut
        title="Our Services"
        description=" Hospitality For Every Occasion"
      >
        <ServicesCard />
      </SectionLayOut>
    <SectionLayOut
        title="Our Gallery"
        description="Projects we Handled in Gallery"/>
    </>
  );
}
