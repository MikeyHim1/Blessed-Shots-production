import React from "react";

const About = () => {
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-8 text-gray-800 relative">
          <span className="relative inline-block">
            About Us
            <span className="absolute bottom-0 left-0 w-full h-1 bg-red-500 transform -translate-y-2"></span>
          </span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          Welcome to our production house. We provide high-quality video production services with a focus on creativity, technical excellence, and delivering your vision.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Mission</h2>
            <p className="text-gray-600">
              To create compelling visual stories that captivate audiences and help our clients achieve their goals through innovative production techniques.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Vision</h2>
            <p className="text-gray-600">
              To be the leading production house known for creative excellence, exceptional service, and helping brands connect with their audiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;