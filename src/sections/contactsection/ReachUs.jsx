import { Locate, PhoneCall } from "lucide-react";
import { MdEmail } from "react-icons/md";

export default function ReachUs(props) {

    

    return (
    <>
<section className="bg-indigo-950 py-12 md:py-20 px-4">
  <div className="max-w-6xl mx-auto">
    <div className="text-center max-w-2xl mx-auto">
      <h4 className="text-purple-400 font-semibold tracking-widest text-sm mb-2">
        CONTACT US
      </h4>
      <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">
        Let's Plan your welcome
      </h1>
      <p className="text-gray-300 mb-10">
        Tell us about your event and we'll respond with availability and a
        tailored plan.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-6">
      <div className="flex items-center gap-4 bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
        <div className="shrink-0 w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center">
          <PhoneCall size={25} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-purple-600 tracking-widest">
            PHONE
          </h4>
          <p className="text-indigo-950 font-medium">+256760487847</p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
        <div className="shrink-0 w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center">
          <MdEmail size={25} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-purple-600 tracking-widest">
            EMAIL
          </h4>
          <p className="text-indigo-950 font-medium break-all">
            litushers@gmail.com
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
        <div className="shrink-0 w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center">
          <Locate size={25} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-purple-600 tracking-widest">
            LOCATION
          </h4>
          <p className="text-indigo-950 font-medium">Kampala, Uganda</p>
        </div>
      </div>
    </div>
  </div>
</section>
    </>    
    );
}
