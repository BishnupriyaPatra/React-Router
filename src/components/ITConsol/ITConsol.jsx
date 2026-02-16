import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

function ITConsulting() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);


  const sections = [
    {
      title: 'Strategic IT Planning',
      description:
        'Helping businesses align their IT infrastructure with their overall business strategy, ensuring that technology supports growth and innovation.',
      tools: [
        {
          name: 'IT Roadmap',
          image: 'https://cimatri.com/wp-content/uploads/2023/05/aaa-1.jpg',
          desc: 'Creating a strategic roadmap to guide businesses towards effective IT investments and solutions.',
        },
        {
          name: 'Business Analysis',
          image: 'https://media.licdn.com/dms/image/C4D12AQEopuNUrcO3pg/article-cover_image-shrink_600_2000/0/1632464398051?e=2147483647&v=beta&t=IG5vVSHwfviAjNEvyfaghtaUsspBCFuh2BH210Q8NGQ',
          desc: 'Assessing the current business operations and identifying opportunities for technological improvement.',
        },
        {
          name: 'Change Management',
          image: 'https://eu-images.contentstack.com/v3/assets/blt69509c9116440be8/blt9ecd1d43bc866925/6669f9cb2c656f72a946e9bb/changemanagement_NicoElNino-AlamyStockPhoto.jpg?width=1280&auto=webp&quality=95&format=jpg&disable=upscale',
          desc: 'Helping organizations manage and adopt changes in IT systems and processes smoothly.',
        },
      ],
    },
    
    {
      title: 'Security Consulting',
      description:
        'Offering cybersecurity expertise to help businesses protect their digital assets, manage risks, and comply with industry regulations.',
      tools: [
        {
          name: 'Network Security',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaBBaTbf7RTHhr96T0Xk8lmjgSZOyHTwNYwQ&s',
          desc: 'Consulting on best practices for securing corporate networks from cyber threats.',
        },
        {
          name: 'Compliance and Auditing',
          image: 'https://track.g2.com/hubfs/compliance%20audit@2x.png',
          desc: 'Ensuring businesses meet industry-specific regulations and standards through continuous audits and assessments.',
        },
        {
          name: 'Data Protection',
          image: 'https://www.livelaw.in/h-upload/images/data-protection.jpg',
          desc: 'Helping businesses secure sensitive data and protect against data breaches.',
        },
      ],
    },
    
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-indigo-100 p-6">
      <h1 className="text-4xl font-bold text-center text-indigo-700 mb-8">
        IT Consulting Services
      </h1>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
        Empower your business with tailored IT consulting services to optimize technology investments, enhance security, and drive growth.
      </p>

      {sections.map((section, index) => (
        <div key={index} className="mb-12">
          <h2 className="text-3xl font-bold text-indigo-600 mb-4">{section.title}</h2>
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
                  <h3 className="text-xl font-semibold text-indigo-600">{tool.name}</h3>
                  <p className="text-gray-600 mt-2">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-12 text-center">
        <h2 className="text-3xl font-bold text-indigo-700">Ready to Enhance Your IT Strategy?</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Let us help you take the right steps towards a more efficient, secure, and scalable IT infrastructure.
        </p>
        <Link to="/contact">
          <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700">
            Contact Us
          </button>
        </Link>
      </div>
    </div>
  );
}

export default ITConsulting;
