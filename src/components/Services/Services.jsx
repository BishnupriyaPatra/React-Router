import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaLaptopCode, FaMobileAlt, FaCloud, FaShieldAlt, FaChartBar, FaTools } from 'react-icons/fa';


function Services() {

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);

  
  return (
    <div className="bg-gradient-to-b from-blue-100 via-purple-100 to-pink-100 py-12 px-6">
      <h1 className="text-5xl font-extrabold text-center text-gray-800 mb-8">
        <span className="text-blue-500">Our</span> Services
      </h1>
      <p className="text-lg text-center text-gray-700 mb-12 max-w-2xl mx-auto">
        At <span className="text-purple-500 font-semibold">CodeCrafters Hub</span>, we deliver innovative, reliable, and customized technology solutions 
        to empower your business in the digital era. Let us help you achieve your goals with our expert services.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Service Card 1 */}
        <div className="bg-white p-6 rounded-lg shadow-xl hover:scale-105 transform transition duration-300">
          <div className="text-blue-500 text-4xl mb-4">
            <FaLaptopCode />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Web Development</h2>
          <p className="text-gray-600 mb-4">
            Build responsive, scalable, and user-friendly websites with modern frameworks to enhance your online presence.
          </p>
          <Link to="/webdev">
          <button className="mt-auto px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition" >
            Learn More
          </button>
          </Link>
          
        </div>

        {/* Service Card 2 */}
        <div className="bg-white p-6 rounded-lg shadow-xl hover:scale-105 transform transition duration-300">
          <div className="text-purple-500 text-4xl mb-4">
            <FaMobileAlt />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mobile App Development</h2>
          <p className="text-gray-600 mb-4">
            Create high-performing mobile applications for Android and iOS platforms with seamless user experiences.
          </p>
          
          <Link to="/mobileapp">
          <button className="mt-auto px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
            Learn More
          </button>
          </Link>
        </div>

        {/* Service Card 3 */}
        <div className="bg-white p-6 rounded-lg shadow-xl hover:scale-105 transform transition duration-300">
          <div className="text-pink-500 text-4xl mb-4">
            <FaCloud />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Cloud Solutions</h2>
          <p className="text-gray-600 mb-4">
            Provide secure, scalable, and efficient cloud computing solutions for hosting, storage, and deployment.
          </p>
          <Link to="/cloud">
          <button className="mt-auto px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition">
            Learn More
          </button>
          </Link>
        </div>

        {/* Service Card 4 */}
        <div className="bg-white p-6 rounded-lg shadow-xl hover:scale-105 transform transition duration-300">
          <div className="text-red-500 text-4xl mb-4">
            <FaShieldAlt />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Cybersecurity Services</h2>
          <p className="text-gray-600 mb-4">
            Protect your digital assets with advanced threat analysis, real-time monitoring, and data encryption.
          </p>
          
          <Link to="/cyber">
          <button className="mt-auto px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
            Learn More
          </button>
          </Link>
        </div>

        {/* Service Card 5 */}
        <div className="bg-white p-6 rounded-lg shadow-xl hover:scale-105 transform transition duration-300">
          <div className="text-green-500 text-4xl mb-4">
            <FaChartBar />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Data Analytics</h2>
          <p className="text-gray-600 mb-4">
            Unlock the power of data with insights-driven analytics to make smarter and faster business decisions.
          </p>
          
          <Link to="/dataa">
          <button className="mt-auto px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
            Learn More
          </button>
          </Link>
        </div>

        {/* Service Card 6 */}
        <div className="bg-white p-6 rounded-lg shadow-xl hover:scale-105 transform transition duration-300">
          <div className="text-yellow-500 text-4xl mb-4">
            <FaTools />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">IT Consulting</h2>
          <p className="text-gray-600 mb-4">
            Align your IT strategy with your business goals through expert guidance and tailored recommendations.
          </p>
          
          <Link to="/itconsol">
          <button className="mt-auto px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
            Learn More
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Services;
