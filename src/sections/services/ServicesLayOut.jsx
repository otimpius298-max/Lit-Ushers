import ServicesCard from "./ServicesCard";

export default function ServicesLayOut(props) {
    

    return (
 <section className="bg-white py-20">
  <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    <div className="col-span-full text-center mb-6">
        <p className="p-6 text-purple-600 font-bold">Our Services</p>
      <h1 className="text-3xl md:text-4xl font-bold text-indigo-950">
        Hospitality For Every Occasion
      </h1>
    </div>
    <ServicesCard/>
    </div>
    </section>
    );
}
