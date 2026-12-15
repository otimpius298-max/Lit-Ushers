export default function SectionLayOut(props) {
    const {children, title, id,description, bg} = props    

    return (
        <>
        
         <section id={id} className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="col-span-full text-center mb-6">
                <p className="p-6 text-purple-600 font-bold">{title}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-indigo-950">
                {description}
              </h1>
            </div>
            {children}
            </div>
            </section>
        </>
    );
}
