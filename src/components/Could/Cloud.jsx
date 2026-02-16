import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

function CloudSolutions() {

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);

  
  const sections = [
    {
      title: 'Infrastructure as a Service (IaaS)',
      description:
        'IaaS provides virtualized computing resources over the internet, enabling scalability and cost efficiency.',
      tools: [
        {
          name: 'Amazon Web Services (AWS)',
          image: 'https://www.pax8.com/blog/wp-content/uploads/sites/13/2023/05/aws-logo.jpg',
          desc: 'A comprehensive cloud computing platform offering virtual servers, storage, and networking.',
        },
        {
          name: 'Microsoft Azure',
          image: 'https://www.loffler.com/hubfs/Microsoft%20Azure%20Blog.jpg',
          desc: 'Microsoft’s IaaS offering, providing a range of tools for hosting and managing applications in the cloud.',
        },
        {
          name: 'Google Cloud Platform (GCP)',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN8zbHpoocDY1P-13GnnRDX7Y21dqSNL7TJA&s',
          desc: 'Google’s IaaS service offering powerful tools for data storage, computing, and AI.',
        },
      ],
    },
    {
      title: 'Platform as a Service (PaaS)',
      description:
        'PaaS provides a platform allowing developers to build and deploy applications without managing the underlying infrastructure.',
      tools: [
        {
          name: 'Heroku',
          image: 'https://miro.medium.com/v2/resize:fit:1200/1*kg8aAUNxI055OhNhT04srQ.png',
          desc: 'A PaaS service that simplifies app deployment and management for developers.',
        },
        {
          name: 'Google App Engine',
          image: 'https://happycoding.io/tutorials/java-server/images/hosting-google-app-engine-6.png',
          desc: 'A platform for building and deploying scalable web and mobile applications.',
        },
        {
          name: 'Red Hat OpenShift',
          image: 'https://developers.redhat.com/sites/default/files/SP-openshift_1200x630_0.png',
          desc: 'An enterprise-grade Kubernetes-based PaaS solution.',
        },
      ],
    },
    {
      title: 'Software as a Service (SaaS)',
      description:
        'SaaS delivers applications over the internet as a service, eliminating the need for local installations.',
      tools: [
        {
          name: 'Salesforce',
          image: 'https://veri.cloud/wp-content/uploads/2022/06/salesforce-sertifikasyonu-hazirlamaniza-yardimci-olacak-tuyolar-1-1.jpg',
          desc: 'A leading SaaS platform for customer relationship management (CRM).',
        },
        {
          name: 'Microsoft Office 365',
          image: 'https://cdn2.hubspot.net/hubfs/6019258/microsoft-office-365-logo-2016-100727915-large.jpg',
          desc: 'A cloud-based productivity suite with tools for collaboration and communication.',
        },
        {
          name: 'Slack',
          image: 'https://d34u8crftukxnk.cloudfront.net/slackpress/prod/sites/6/2019-01_BrandRefresh_slack-brand-refresh_unfurl-1.png',
          desc: 'A popular SaaS platform for team communication and collaboration.',
        },
      ],
    },
    {
      title: 'Hybrid Cloud Solutions',
      description:
        'Hybrid cloud solutions combine private and public clouds, offering flexibility and optimized workloads.',
      tools: [
        {
          name: 'VMware Cloud on AWS',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRS2s9R5a84v3Qgn0Nf0r_A5ZCHFCrRGHAwQ&s',
          desc: 'A hybrid solution enabling seamless integration of on-premise data centers with AWS.',
        },
        {
          name: 'Azure Stack',
          image: 'https://3.bp.blogspot.com/-Z6mKTwKx3cU/XLGsNeHYlpI/AAAAAAAAALU/sSMvKlElH80yTO0KC8nXuXwNUkME7aryACLcBGAs/s1600/asdk.gif',
          desc: 'Microsoft’s hybrid cloud platform bridging on-premise environments with Azure.',
        },
        {
          name: 'Google Anthos',
          image: 'https://www.cuelogic.com/wp-content/uploads/2021/06/What-is-Anthos.jpg',
          desc: 'A hybrid and multi-cloud platform for managing Kubernetes clusters.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-50 to-pink-100 p-6">
      <h1 className="text-4xl font-bold text-center text-pink-700 mb-8">
        Explore Cloud Solutions
      </h1>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
        Discover cutting-edge cloud solutions to optimize your business processes, scale efficiently, and innovate faster.
      </p>

      {sections.map((section, index) => (
        <div key={index} className="mb-12">
          <h2 className="text-3xl font-bold text-pink-600 mb-4">{section.title}</h2>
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
                  <h3 className="text-xl font-semibold text-pink-600">{tool.name}</h3>
                  <p className="text-gray-600 mt-2">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-12 text-center">
        <h2 className="text-3xl font-bold text-pink-700">Ready to Learn More?</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Reach out to explore cloud solutions and discover how you can integrate them into your workflows for better performance and efficiency.
        </p>
        <Link to="/contact">
          <button className="mt-6 px-6 py-3 bg-pink-600 text-white rounded-lg shadow-md hover:bg-pink-700">
            Contact Us
          </button>
        </Link>
      </div>
    </div>
  );
}

export default CloudSolutions;
