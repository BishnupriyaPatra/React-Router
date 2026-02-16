import React from 'react';
import { useLoaderData } from 'react-router-dom';

function Github() {
  const data = useLoaderData();

  return (
    <div className="text-center m-4 bg-gray-300 text-black p-8 rounded-lg shadow-lg">
      {/* GitHub Card */}
      <div className="mb-8">
        <div className="mb-4 text-4xl font-bold text-blue-600">My Data</div>
        <div className="flex flex-col md:flex-row items-center">
          <img
            src={data.avatar_url}
            alt="GitHub Avatar"
            width={300}
            className="rounded-full shadow-lg mb-6 md:mb-0 md:mr-8"
          />
          <p className="text-lg mt-6 md:mt-12 text-left">
            I am deeply involved in integrating advanced technologies and expert services to solve our clients' complex business problems. My role focuses on collaborating with a diverse team to brainstorm and implement innovative solutions that drive significant improvements in operational efficiency, security, and productivity. By combining different perspectives and cutting-edge technology, we create impactful strategies that not only address current challenges but also anticipate future needs, helping our clients excel in a dynamic and competitive environment.
          </p>
        </div>
      </div>

      {/* Additional Content Outside the Card */}
      <div className="mt-16 space-y-6">
        <h2 className="text-3xl text-blue-600 font-bold">About Our Vision</h2>
        <p className="text-lg text-black max-w-4xl mx-auto">
          As the founder of this innovative company, I aim to lead with a vision to empower businesses with state-of-the-art technology solutions. My passion for technology and commitment to excellence drive the creation of tools and strategies that elevate businesses to new heights.
        </p>

        <h2 className="text-3xl text-blue-600 font-bold">Our Core Values</h2>
        <ul className="text-lg text-black max-w-4xl mx-auto list-disc list-inside">
          <li>Commitment to delivering cutting-edge technology solutions.</li>
          <li>Focus on fostering long-term relationships with our clients.</li>
          <li>Dedication to continuous innovation and improvement.</li>
        </ul>

        <h2 className="text-3xl text-blue-600 font-bold">Our Mission</h2>
        <p className="text-lg text-black max-w-4xl mx-auto">
          Our mission is to bridge the gap between business challenges and technological capabilities by creating customized solutions tailored to our clients' unique needs. We strive to enhance operational efficiency, ensure data security, and promote sustainable growth for businesses of all sizes.
        </p>
      </div>
    </div>
  );
}

export default Github;

// Loader Function
export const githubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/BishnupriyaPatra');
  return response.json();
};
