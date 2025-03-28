import React from "react";

const Services = () => {
  const servicesList = [
    {
      title: "Film Production",
      description: "Full-service film production including pre-production planning, shooting, and post-production.",
      icon: "🎬"
    },
    {
      title: "Video Editing",
      description: "Professional video editing services to transform your raw footage into a polished final product.",
      icon: "✂️"
    },
    {
      title: "Post Production",
      description: "Comprehensive post-production services including color grading, sound design, and visual effects.",
      icon: "🎨"
    }
  ];

  return (
    <div className="container mx-auto py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center text-gray-800 relative">
          <span className="relative inline-block">
            Our Services
            <span className="absolute bottom-0 left-0 w-full h-1 bg-red-500 transform -translate-y-2"></span>
          </span>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h2 className="text-2xl font-semibold mb-3 text-gray-800">{service.title}</h2>
              <p className="text-gray-600">{service.description}</p>
              <button className="mt-6 inline-block px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-300 font-medium">
                Learn More
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gray-50 p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Custom Services</h2>
          <p className="text-gray-600 mb-4">
            Need something specific? We offer customized production services tailored to your unique project requirements.
          </p>
          <button className="inline-block px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium">
            Request Custom Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;