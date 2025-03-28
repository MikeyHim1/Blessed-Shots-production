import React, { useState } from "react";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Catalogue from "./pages/Catalogue";

const App = () => {
  const [currentPage, setCurrentPage] = useState("about");

  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "contact":
        return <Contact />;
      case "booking":
        return <Booking />;
      case "catalogue":
        return <Catalogue />;
      default:
        return <About />;
    }
  };

  return (
    <div>
      <Navbar setCurrentPage={setCurrentPage} />
      <div className="content">{renderPage()}</div>
    </div>
  );
};

export default App;
