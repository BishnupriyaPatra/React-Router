import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

function WebDev() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);


  const sections = [
    {
      title: 'Frontend Development',
      description: 'Frontend development involves creating user interfaces and experiences.',
      tools: [
        {
          name: 'React.js',
          image: 'https://tse3.mm.bing.net/th?id=OIP.KUjro0G-igf6P3lvlcDrTQHaD_&pid=Api&P=0&h=180',
          desc: 'A JavaScript library for building fast, scalable, and dynamic user interfaces.',
        },
        {
          name: 'Vue.js',
          image: 'https://swansoftwaresolutions.com/wp-content/uploads/2020/01/Benefits-of-Using-VUE.JS.jpeg',
          desc: 'An open-source JavaScript framework for building user interfaces and SPAs.',
        },
        {
          name: 'Angular',
          image: 'https://swansoftwaresolutions.com/wp-content/uploads/2019/04/The-Fundamentals-of-AngularJS-Framework-in-Programming.jpg',
          desc: 'A TypeScript-based framework for building robust single-page applications.',
        },
      ],
    },
    {
      title: 'Backend Development',
      description: 'Backend development focuses on server-side logic, APIs, and databases.',
      tools: [
        {
          name: 'Node.js',
          image: 'https://wallpapercave.com/wp/wp5070716.jpg',
          desc: 'A runtime environment for executing JavaScript on the server-side.',
        },
        {
          name: 'Python (Django)',
          image: 'https://wallpapercave.com/wp/wp12510358.jpg',
          desc: 'A Python framework for building secure and scalable web backends.',
        },
        {
          name: 'Ruby on Rails',
          image: 'https://www.pullrequest.com/blog/how-to-build-an-api-with-ruby-on-rails/images/how-to-build-an-api-with-ruby-on-rails.jpg',
          desc: 'A Ruby framework for building database-backed web applications.',
        },
      ],
    },
    {
      title: 'Databases',
      description: 'Databases store and manage application data efficiently.',
      tools: [
        {
          name: 'MongoDB',
          image: 'https://www.filepicker.io/api/file/7vjtVUXBQHyTO4AhJ7mW',
          desc: 'A NoSQL database for handling unstructured and semi-structured data.',
        },
        {
          name: 'MySQL',
          image: 'https://assets.website-files.com/61b7127e64746d558d27873a/638a2b378d4847c27740694b_Blog_What%20is%20MySQL%20CDC_%203%20Easy%20Methods%20to%20Stream%20Data.png',
          desc: 'A widely-used relational database management system.',
        },
        {
          name: 'PostgreSQL',
          image: 'https://estuary.dev/static/526555c9ae8aa283d776b1f06103a160/bb8ee/e3bdc5_postgresql_data_types_2bf7e4d832.png',
          desc: 'An advanced relational database with powerful query capabilities.',
        },
      ],
    },
    {
      title: 'Fullstack Development',
      description: 'Fullstack development combines frontend and backend expertise to build complete web applications.',
      tools: [
        {
          name: 'MERN Stack',
          image: 'https://thereadersea.com/wp-content/uploads/2023/05/mern-stack.png',
          desc: 'A fullstack combination of MongoDB, Express, React, and Node.js.',
        },
        {
          name: 'MEAN Stack',
          image: 'https://i.ytimg.com/vi/JnyBjeMmJyY/maxresdefault.jpg',
          desc: 'A stack comprising MongoDB, Express, Angular, and Node.js for fullstack development.',
        },
        {
          name: 'LAMP Stack',
          image: 'https://www.emizentech.com/blog/wp-content/uploads/sites/2/2023/11/What-is-Lamp-Stack.jpg',
          desc: 'A stack for building dynamic websites using Linux, Apache, MySQL, and PHP.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-50 to-pink-100 p-6">
      <h1 className="text-4xl font-bold text-center text-rose-700 mb-8">
        Explore Web Development
      </h1>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
        Dive into the world of web development, mastering skills in frontend design, 
        backend logic, database management, and fullstack development. Discover the tools 
        and technologies that power modern web applications.
      </p>

      {sections.map((section, index) => (
        <div key={index} className="mb-12">
          <h2 className="text-3xl font-bold text-rose-600 mb-4">{section.title}</h2>
          <p className="text-gray-600 mb-6">{section.description}</p>
          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {section.tools.map((tool, toolIndex) => (
              <div
                key={toolIndex}
                className="bg-white shadow-lg rounded-lg overflow-hidden transition-transform transform hover:scale-105"
              >
                <img
                  src={tool.image}
                  alt={tool.name}
                  className="h-100 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-rose-600">{tool.name}</h3>
                  <p className="text-gray-600 mt-2">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-12 text-center">
        <h2 className="text-3xl font-bold text-rose-700">Ready to Learn More?</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Get in touch to learn more about web development and how you can get started with building amazing web applications.
        </p>
        <Link to="/contact">
          <button className="mt-6 px-6 py-3 bg-rose-600 text-white rounded-lg shadow-md hover:bg-rose-700">
            Contact Us
          </button>
        </Link>
      </div>
    </div>
  );
}

export default WebDev;
