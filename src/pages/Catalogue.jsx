import React, { useState } from "react";

const Catalogue = () => {
  const [filter, setFilter] = useState("all");
  
  const portfolioItems = [
    {
      id: 1,
      title: "Commercial Brand Film",
      category: "commercial",
      description: "A high-end commercial for a luxury brand showcasing their latest product line.",
      client: "Luxury Brand Inc."
    },
    {
      id: 2,
      title: "Music Video Production",
      category: "music",
      description: "Creative music video for an upcoming artist's debut single.",
      client: "Record Label"
    },
    {
      id: 3,
      title: "Corporate Documentary",
      category: "documentary",
      description: "An in-depth look at company culture and sustainable practices.",
      client: "Tech Solutions Ltd"
    },
    {
      id: 4,
      title: "Short Film",
      category: "film",
      description: "Award-winning short film exploring themes of connection in modern society.",
      client: "Independent Production"
    },
    {
      id: 5,
      title: "Event Coverage",
      category: "event",
      description: "Comprehensive coverage of a major industry conference with interviews.",
      client: "Conference Organizers"
    },
    {
      id: 6,
      title: "Product Launch Video",
      category: "commercial",
      description: "Dynamic product reveal video with motion graphics and custom animations.",
      client: "Tech Innovations Co."
    }
  ];
  
  const filteredItems = filter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);
  
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800 relative">
          <span className="relative inline-block">
            Our Catalogue
            <span className="absolute bottom-0 left-0 w-full h-1 bg-red-500 transform -translate-y-2"></span>
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Browse through our portfolio of previous work. Each project showcases our commitment to creativity, technical excellence, and client satisfaction.
        </p>
        
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setFilter("all")} 
              className={`px-4 py-2 rounded-md m-1 font-medium transition-colors duration-300 ${filter === "all" ? "bg-red-500 text-white" : "text-gray-700 hover:bg-gray-200"}`}
            >
              All Projects
            </button>
            <button 
              onClick={() => setFilter("commercial")} 
              className={`px-4 py-2 rounded-md m-1 font-medium transition-colors duration-300 ${filter === "commercial" ? "bg-red-500 text-white" : "text-gray-700 hover:bg-gray-200"}`}
            >
              Commercials
            </button>
            <button 
              onClick={() => setFilter("music")} 
              className={`px-4 py-2 rounded-md m-1 font-medium transition-colors duration-300 ${filter === "music" ? "bg-red-500 text-white" : "text-gray-700 hover:bg-gray-200"}`}
            >
              Music Videos
            </button>
            <button 
              onClick={() => setFilter("documentary")} 
              className={`px-4 py-2 rounded-md m-1 font-medium transition-colors duration-300 ${filter === "documentary" ? "bg-red-500 text-white" : "text-gray-700 hover:bg-gray-200"}`}
            >
              Documentaries
            </button>
            <button 
              onClick={() => setFilter("film")} 
              className={`px-4 py-2 rounded-md m-1 font-medium transition-colors duration-300 ${filter === "film" ? "bg-red-500 text-white" : "text-gray-700 hover:bg-gray-200"}`}
            >
              Films
            </button>
            <button 
              onClick={() => setFilter("event")} 
              className={`px-4 py-2 rounded-md m-1 font-medium transition-colors duration-300 ${filter === "event" ? "bg-red-500 text-white" : "text-gray-700 hover:bg-gray-200"}`}
            >
              Events
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
              <div className="h-64 bg-gray-200 relative">
                <img 
                  src="/api/placeholder/400/320" 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white text-sm px-3 py-1 rounded-full">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-4">Client: {item.client}</p>
                <p className="text-gray-600 mb-6">{item.description}</p>
                <div className="flex justify-between items-center">
                  <button className="text-red-500 font-medium hover:underline">
                    View Details
                  </button>
                  <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black transition-colors duration-300">
                    Watch Video
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button className="bg-red-500 text-white px-8 py-3 rounded-lg hover:bg-red-600 transition-colors duration-300 font-medium">
            Load More Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default Catalogue;