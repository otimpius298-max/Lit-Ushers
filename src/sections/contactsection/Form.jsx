import { useRef } from "react";
import { Input, Select, Textarea } from "rizzui";

const options = [
  {
    label: "Kwanjula / Kuhingira",
    value: "introduction",
  },
  {
    label: "Wedding",
    value: "wedding",
  },
  {
    label: "Corporate & Conferences",
    value: "conference",
  },
  {
    label: "Religious Gatherings",
    value: "religous",
  },
  {
    label: "Private & Social Events",
    value: "private",
  },
  {
    label: "Sports Events",
    value: "sports",
  },
  {
    label: "Graduation Ceremonies",
    value: "graduations",
  },
];
export default function Form(props) {
  const formRef = useRef(null);

  const handleChange = (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(formRef.current));
    console.log("Data", formData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-purple-600 font-semibold uppercase tracking-widest text-sm mb-3">
              Get In Touch
            </h3>

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
              Book Our Ushers
            </h1>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Tell us about your upcoming event. We would love to help make it
              organized, welcoming and memorable.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-gray-100">
            <form
              ref={formRef}
              onChange={handleChange}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  name="fullName"
                  type="text"
                  label="Full Name"
                  placeholder="Enter your name"
                  maxLength={50}
                  required
                  size="lg"
                  labelClassName="text-gray-700 font-semibold mb-1"
                  inputClassName="bg-gray-50 border border-gray-300 rounded-lg hover:border-purple-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                />

                <Input
                  type="email"
                  label="Email Address"
                  placeholder="Enter your email address"
                  required
                  inputClassName="bg-gray-50 border border-gray-300 rounded-lg hover:border-purple-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select options={options} placeholder="select event..." label="Event Type" selectClassName="bg-gray-50 border border-gray-300 rounded-lg hover:border-purple-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-200" required />

                <Input
                  type="date"
                  label="Select Date"
                  placeholder="selet event date"
                  inputClassName="bg-gray-50 border border-gray-300 rounded-lg hover:border-purple-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                />
              </div>

              <div>
                <Textarea
                textareaClassName="bg-gray-50 border border-gray-300 rounded-lg hover:border-purple-400 focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                  label="Message"
                  placeholder="Tell us more about your event..."
                  minLength={5}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700
            text-white font-semibold py-3.5 rounded-lg
            transition-all duration-300 hover:shadow-lg
            hover:shadow-purple-500/30"
                >
                  Send Booking Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
