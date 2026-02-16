import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

function MobileApp() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);


  const sections = [
    {
      title: 'Frontend Development',
      description: 'Frontend development for mobile apps focuses on creating user-friendly interfaces and seamless experiences.',
      tools: [
        {
          name: 'Flutter',
          image: 'https://www.mindinventory.com/blog/wp-content/uploads/2022/10/flutter-3.png',
          desc: 'A UI toolkit by Google for building natively compiled applications for mobile, web, and desktop.',
        },
        {
          name: 'React Native',
          image: 'https://cdn-ckjba.nitrocdn.com/XvHIXtRQMUYzLjoXbfBpiwAcydcSSOVj/assets/images/optimized/rev-81f45bc/www.ciat.edu/wp-content/uploads/2022/10/react-logo.svg',
          desc: 'A framework by Facebook for building cross-platform mobile applications using JavaScript.',
        },
        {
          name: 'Swift (iOS)',
          image: 'https://cdn.prod.website-files.com/62ebf26875eba5d0775548fe/6445f9fc857e3615b7d1798f_Ios%20swift.webp',
          desc: 'A powerful programming language used for building native iOS applications.',
        },
      ],
    },
    {
      title: 'Backend Development',
      description: 'Backend development powers the server-side logic and APIs for mobile applications.',
      tools: [
        {
          name: 'Firebase',
          image: 'https://firebase.google.com/images/social.png',
          desc: 'A platform by Google providing backend services, APIs, and database solutions for mobile apps.',
        },
        {
          name: 'Node.js',
          image: 'https://images.ctfassets.net/aq13lwl6616q/7cS8gBoWulxkWNWEm0FspJ/c7eb42dd82e27279307f8b9fc9b136fa/nodejs_cover_photo_smaller_size.png',
          desc: 'A runtime environment for server-side development, widely used for building scalable APIs.',
        },
        {
          name: 'Ruby on Rails',
          image: 'https://d32myzxfxyl12w.cloudfront.net/images/blog_images/3f9a4a47edcd41fc111e5c994bc21ce0991b52f0.webp?1702029971',
          desc: 'A robust framework for building server-side logic for mobile app backends.',
        },
      ],
    },
    {
      title: 'Databases',
      description: 'Databases are essential for storing and retrieving data in mobile applications.',
      tools: [
        {
          name: 'SQLite',
          image: 'https://miro.medium.com/v2/resize:fit:852/1*vh9pHJkqksf3wtmYodIyNg.jpeg',
          desc: 'A lightweight database often embedded directly in mobile applications.',
        },
        {
          name: 'MongoDB',
          image: 'https://miro.medium.com/v2/resize:fit:1200/1*QJnvahq_EBdUGjYQUYrhvA.png',
          desc: 'A NoSQL database for storing unstructured and semi-structured data.',
        },
        {
          name: 'PostgreSQL',
          image: 'https://btech.id/media/images/Page/2023/07/07/postgres-2583895412',
          desc: 'An advanced database system for robust data management.',
        },
      ],
    },
    {
      title: 'Fullstack Development',
      description: 'Fullstack mobile app development combines both frontend and backend expertise.',
      tools: [
        {
          name: 'Flutter with Firebase',
          image: 'https://miro.medium.com/v2/resize:fit:1400/0*CSEeH1W4t_HiOAF6',
          desc: 'A combination of Flutter for frontend and Firebase for backend and database management.',
        },
        {
          name: 'React Native with Express',
          image: 'https://i.ytimg.com/vi/MY_DEKLQiOU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDGD6LBjPRTQ9maEqBHS4qTBtBG8w',
          desc: 'React Native for frontend development paired with Express.js for server-side logic.',
        },
        {
          name: 'Kotlin with Spring Boot',
          image: 'https://img-c.udemycdn.com/course/750x422/4328872_9dd2.jpg',
          desc: 'A stack for building native Android apps with Kotlin and backend APIs using Spring Boot.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Explore Mobile App Development
      </h1>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
        Learn about the technologies and tools essential for building robust mobile applications. From frontend to backend and fullstack development, master everything you need to create powerful mobile apps.
      </p>

      {sections.map((section, index) => (
        <div key={index} className="mb-12">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">{section.title}</h2>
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
                  className="h-40 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-600">{tool.name}</h3>
                  <p className="text-gray-600 mt-2">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-12 text-center">
        <h2 className="text-3xl font-bold text-blue-700">Ready to Learn More?</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Get in touch to dive deeper into mobile app development and discover the technologies you can master to build great apps.
        </p>
        <Link to="/contact">
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700">
            Contact Us
          </button>
        </Link>
      </div>
    </div>
  );
}

export default MobileApp;
