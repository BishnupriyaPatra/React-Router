import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

function DataAnalytics() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);


  const sections = [
    {
      title: 'Data Processing',
      description:
        'Efficiently collect, clean, and prepare raw data for analysis, ensuring high-quality and reliable datasets.',
      tools: [
        {
          name: 'Data Warehousing',
          image: 'https://galaktika-soft.com/wp-content/uploads/2019/03/What-is-Data-Warehouse.jpg',
          desc: 'Storing and managing large datasets for easy access and analysis.',
        },
        {
          name: 'ETL Tools',
          image: 'https://res.cloudinary.com/hevo/images/c_scale,w_448,h_252,dpr_2.625/f_webp,q_auto:best/v1686083660/hevo-learn-1/AWS-ETL-Tools/AWS-ETL-Tools.png?_i=AA',
          desc: 'Extract, Transform, and Load data from different sources to prepare for analysis.',
        },
        {
          name: 'Data Cleaning',
          image: 'https://www.unimrkt.com/images/blog/data-cleaning-thum.webp',
          desc: 'Removing inconsistencies and correcting errors in datasets to ensure data quality.',
        },
      ],
    },
    {
      title: 'Data Visualization',
      description:
        'Transforming data into visual representations, making it easier to understand trends, patterns, and insights.',
      tools: [
        {
          name: 'Tableau',
          image: 'https://www.tableau.com/sites/default/files/2023-07/Data%20culture.png',
          desc: 'Interactive data visualization platform that helps visualize and analyze data.',
        },
        {
          name: 'Power BI',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn-F-EgP1CkLQE25J9bGAHyBjhrEGqR2AWag&s',
          desc: 'Business analytics tool to visualize data and share insights across organizations.',
        },
        {
          name: 'Google Data Studio',
          image: 'https://www.bounteous.com/sites/default/files/insights/2021-01/previews/20210104-blog-getting-started-with-data-visualization-using-google-data-studio-website-v01.png',
          desc: 'A free tool to create customizable dashboards and reports.',
        },
      ],
    },
   
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Data Analytics Services
      </h1>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
        Unlock the power of your data with our data analytics services to gain actionable insights and make data-driven decisions.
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
        <h2 className="text-3xl font-bold text-blue-700">Ready to Start Analyzing Your Data?</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Get in touch with us to discuss how our data analytics services can help your business leverage its data for growth and success.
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

export default DataAnalytics;
