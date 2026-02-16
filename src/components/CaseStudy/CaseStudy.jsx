import React from 'react'
import { FaIndustry, FaTools, FaProjectDiagram, FaRegLightbulb, FaCode, FaChartBar, FaLaptopCode, FaShieldAlt, FaMobileAlt } from "react-icons/fa";


function CaseStudy() {
    const caseStudies = [
        {
          title: "Transforming E-commerce Operations",
          client: "XYZ Retail Solutions",
          industry: "E-commerce",
          icon: <FaIndustry className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "XYZ Retail struggled with an outdated e-commerce platform that caused frequent downtime, poor user experience, and limited scalability. Their goal was to modernize the platform while ensuring seamless operations during the upgrade.",
          solution: [
            "Developed a robust, scalable e-commerce platform using modern technologies.",
            "Designed a user-friendly interface for improved customer experience.",
            "Implemented advanced caching and load balancing for high performance.",
          ],
          results:
            "The new platform reduced downtime by 95%, increased sales by 35%, and enhanced customer satisfaction.",
        },
        {
          title: "Streamlining Logistics with AI",
          client: "Global Freight Corp",
          industry: "Logistics",
          icon: <FaTools className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Managing inventory and optimizing routes across multiple warehouses posed significant inefficiencies for Global Freight Corp.",
          solution: [
            "Developed an AI-powered logistics system to optimize route planning.",
            "Integrated real-time tracking for enhanced visibility.",
            "Provided predictive analytics to anticipate demand and minimize waste.",
          ],
          results:
            "Operational costs reduced by 25%, and delivery times improved by 40%.",
        },
        {
          title: "Revolutionizing Healthcare Systems",
          client: "MediHealth Solutions",
          industry: "Healthcare",
          icon: <FaProjectDiagram className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Outdated systems led to inefficiencies in patient record management and appointment scheduling.",
          solution: [
            "Implemented a cloud-based system for managing patient records securely.",
            "Developed a mobile app for real-time appointment scheduling.",
            "Integrated data analytics to monitor patient health trends.",
          ],
          results:
            "Operational efficiency increased by 50%, reducing wait times and improving patient satisfaction.",
        },
        {
          title: "Enhancing Cybersecurity for Enterprises",
          client: "SecureTech",
          industry: "Cybersecurity",
          icon: <FaShieldAlt className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Frequent data breaches and vulnerabilities threatened client trust and data security.",
          solution: [
            "Conducted a comprehensive audit to identify vulnerabilities.",
            "Implemented advanced threat detection and response systems.",
            "Provided employee training to enhance cybersecurity protocols.",
          ],
          results:
            "Data breaches reduced by 90%, significantly improving client trust.",
        },
        {
          title: "Boosting Analytics for Retailers",
          client: "Retail Insights",
          industry: "Retail Analytics",
          icon: <FaChartBar className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Retailers faced challenges in extracting actionable insights from fragmented data sources.",
          solution: [
            "Built a centralized data warehouse for seamless integration.",
            "Developed custom analytics dashboards.",
            "Implemented AI algorithms for trend analysis and forecasting.",
          ],
          results:
            "Sales performance improved by 20% due to accurate trend predictions.",
        },
        {
          title: "Developing Scalable SaaS Platforms",
          client: "SaaSify",
          industry: "Technology",
          icon: <FaLaptopCode className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Scaling the existing SaaS platform to support a rapidly growing user base.",
          solution: [
            "Migrated infrastructure to a scalable cloud platform.",
            "Optimized database performance for handling high traffic.",
            "Implemented a robust API system for seamless integrations.",
          ],
          results:
            "Increased platform uptime to 99.9% and doubled the user capacity.",
        },
        {
          title: "Automating Processes with RPA",
          client: "BizAutomation Inc.",
          industry: "Business Automation",
          icon: <FaRegLightbulb className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Manual processes in invoice management caused delays and errors.",
          solution: [
            "Implemented Robotic Process Automation (RPA) for invoice processing.",
            "Integrated RPA with the company's ERP system.",
            "Provided real-time monitoring and reporting capabilities.",
          ],
          results:
            "Processing time reduced by 60%, and accuracy improved by 90%.",
        },
        {
          title: "Launching a Mobile App for Fitness",
          client: "FitApp",
          industry: "Health & Fitness",
          icon: <FaMobileAlt className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "Users demanded a personalized fitness app to track workouts and provide real-time feedback.",
          solution: [
            "Designed a sleek, user-friendly mobile app for iOS and Android.",
            "Integrated AI-based personal training and nutrition tracking features.",
            "Added real-time chat support for user queries.",
          ],
          results:
            "App downloads surpassed 1 million in the first 6 months, with a 4.8-star rating.",
        },
        {
          title: "Redesigning Websites for Better UX",
          client: "CreativeWeb Studio",
          industry: "Web Development",
          icon: <FaCode className="text-blue-500 text-4xl mb-4" />,
          challenge:
            "The outdated website design negatively impacted user engagement and lead conversion rates.",
          solution: [
            "Redesigned the website with a modern, responsive layout.",
            "Optimized site speed and mobile usability.",
            "Integrated user feedback mechanisms for continuous improvement.",
          ],
          results:
            "Lead conversion rates increased by 30%, and user engagement doubled.",
        },
      ];
    
      return (
        <div className="case-studies bg-gray-100 py-10">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-blue-900 text-center mb-6">
              Case Studies
            </h1>
            <p className="text-lg text-gray-700 text-center mb-8">
              Explore how we've delivered tailored solutions to meet unique business
              challenges and achieve outstanding results.
            </p>
    
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((study, index) => (
                <div
                  key={index}
                  className="p-6 bg-red-50 border border-blue-300 rounded-lg shadow-lg hover:shadow-xl transition-transform duration-300 transform hover:scale-105 flex flex-col justify-between"
                  style={{ maxWidth: "100%" }}
                >
                  <div className="flex flex-col items-center">
                    {study.icon}
                    <h2 className="text-xl font-bold text-blue-700 mb-3 text-center">
                      {study.title}
                    </h2>
                    <p className="text-sm text-gray-500 text-center mb-3">
                      <strong>Client:</strong> {study.client} |{" "}
                      <strong>Industry:</strong> {study.industry}
                    </p>
                  </div>
                  <div>
                    <div className="mb-3">
                      <h3 className="font-semibold text-blue-900">Challenge:</h3>
                      <p className="text-gray-700 text-sm">{study.challenge}</p>
                    </div>
                    <div className="mb-3">
                      <h3 className="font-semibold text-blue-900">Solution:</h3>
                      <ul className="list-disc list-inside text-gray-700 text-sm">
                        {study.solution.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900">Results:</h3>
                      <p className="text-gray-700 text-sm">{study.results}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

export default CaseStudy