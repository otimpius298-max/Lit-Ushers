import Form from "./Form";
import ReachUs from "./ReachUs";

export default function ContactCard(props) {
  return (
    <>
      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="w-full">
            <ReachUs />
          </div>

          <div className="w-full">
            <Form />
          </div>
        </div>
      </div>
    </>
  );
}
