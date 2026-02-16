import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';

function CyberSecurityServices() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);


  const sections = [
    {
      title: 'Network Security',
      description:
        'Protecting the integrity, confidentiality, and availability of data as it is transferred across networks.',
      tools: [
        {
          name: 'Firewall Solutions',
          image: 'https://www.bluechip-gulf.ae/wp-content/uploads/2022/09/Firewall-Systems.jpg',
          desc: 'Advanced firewalls that monitor and control incoming and outgoing network traffic.',
        },
        {
          name: 'VPN Services',
          image: 'https://www.techdee.com/wp-content/uploads/2020/05/best-vpn-service.jpg',
          desc: 'Secure remote access and encrypted data transmission.',
        },
        {
          name: 'IDS/IPS Systems',
          image: 'https://mlfk3cv5yvnx.i.optimole.com/cb:bn-b.2fe21/w:auto/h:auto/q:mauto/f:best/https://www.ninjaone.com/wp-content/uploads/2024/01/ids-vs-ips.jpg',
          desc: 'Intrusion detection and prevention systems to guard against malicious activity.',
        },
      ],
    },
    {
      title: 'Application Security',
      description:
        'Ensuring the safety of software applications by detecting, preventing, and fixing vulnerabilities.',
      tools: [
        {
          name: 'Web Application Firewalls (WAF)',
          image: 'https://traefik.io/static/25a49ede7fa94a025d54d1852e54ac31/Why-does-WAF-matter-in-API-security.jpg',
          desc: 'Protect web applications by filtering and monitoring HTTP traffic.',
        },
        {
          name: 'Static Application Security Testing (SAST)',
          image: 'https://media.licdn.com/dms/image/v2/D5612AQHktFA2tLOi_w/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1706945023589?e=2147483647&v=beta&t=lF90ESWS8v1xNAjan3RKG-VDFt_TzDp1GQGcBc-qmG4',
          desc: 'Analyze source code to find vulnerabilities early in development.',
        },
        {
          name: 'Dynamic Application Security Testing (DAST)',
          image: 'https://blog.gitguardian.com/content/images/size/w1200/2023/12/Dynamic-Application-Security-Testing_-Benefits--Pitfalls--and-Top-Open-Source-Solutions.png',
          desc: 'Identify runtime vulnerabilities during application execution.',
        },
      ],
    },
    {
      title: 'Endpoint Protection',
      description:
        'Securing devices like laptops, desktops, and mobile devices from cyber threats.',
      tools: [
        {
          name: 'Antivirus Solutions',
          image: 'https://www.ncsc.gov.uk/images/Antivirus.png',
          desc: 'Real-time protection from viruses, malware, and other threats.',
        },
        {
          name: 'EDR Solutions',
          image: 'https://media.licdn.com/dms/image/v2/D4E12AQE41BRbahPgPQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1678646587408?e=2147483647&v=beta&t=hlj2vndbVApwej3LkNf7xsUlx3NR_dkV2killUSVg3E',
          desc: 'Endpoint Detection and Response for real-time threat analysis and response.',
        },
        {
          name: 'Mobile Device Management (MDM)',
          image: 'https://media.licdn.com/dms/image/D4E12AQG-LvFljjaZqg/article-cover_image-shrink_720_1280/0/1680902478338?e=2147483647&v=beta&t=WKjbBYJ4V9CPsUc1ORNtEEWgSdOU4x07g8SXPKLPEZE',
          desc: 'Manage and secure devices used in your organization.',
        },
      ],
    },
    
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-50 to-pink-100 p-6">
      <h1 className="text-4xl font-bold text-center text-pink-700 mb-8">
        Cybersecurity Services
      </h1>
      <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
        Secure your digital assets with our comprehensive cybersecurity services, designed to protect against modern cyber threats.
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
        <h2 className="text-3xl font-bold text-pink-700">Want to Enhance Your Security?</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Contact us to learn more about our cybersecurity services and how we can protect your organization from evolving threats.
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

export default CyberSecurityServices;
