import React,{useEffect} from 'react'

export default function About() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);


    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                {/* Header Section */}
                <div className="text-center space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src="https://cdn7.dissolve.com/p/D984_5_741/D984_5_741_1200.jpg"
                            alt="image"
                            className="w-full rounded-lg shadow-lg"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-3xl text-blue-700 font-bold md:text-4xl mb-4">
                            Overview
                        </h2>
                        <p className="mt-0 text-gray-600">
                            “Our client's systems support modern society. In making them faster, more productive, and more secure, we don't just make business work better. We make the world work better.”
                        </p>
                    </div>
                </div>

                {/* Mission Section */}
                <div className="mt-16 md:flex md:items-center md:gap-8">
                    <div className="md:w-1/2">
                        <h2 className="text-2xl text-blue-700 font-bold md:text-4xl mb-4">
                            Our Mission
                        </h2>
                        <p className="text-gray-600">
                            At CodeCrafters Hub, our mission is to drive progress through innovation. We believe in empowering businesses by blending cutting-edge technology and human creativity to solve real-world challenges. From strategy development to execution, we are with our clients every step of the way.
                        </p>
                    </div>
                    <div className="md:w-1/2 mt-8 md:mt-0">
                        <img
                            src="https://t3.ftcdn.net/jpg/04/78/80/14/360_F_478801437_L6euBIK8dEm10QpPjb6DuehtLSJRSnBg.jpg"
                            alt="mission-image"
                            className="w-full rounded-lg shadow-lg"
                        />
                    </div>
                </div>

                {/* What We Do Section */}
                <div className="mt-16 space-y-6">
  <h2 className="text-3xl text-blue-700 font-bold text-center">
    What We Do
  </h2>
  <p className="text-lg text-gray-600 text-center mx-auto max-w-4xl">
    We specialize in combining the latest technology with industry expertise to create solutions that streamline operations, enhance security, and foster innovation. Our approach focuses on providing custom, scalable solutions that align with our clients' goals and transform their businesses for success in the modern digital landscape.
  </p>
  <div className="grid md:grid-cols-3 gap-8 mt-8">
    <div className="text-center p-6 bg-red-50 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <h3 className="text-2xl text-blue-700 font-bold mb-4">Consulting</h3>
      <img
        src="https://freesiteslike.com/wp-content/uploads/2020/04/7fab99c19059f6879986247b7f054930.jpg"
        alt="Consulting"
        className="w-24 h-24 mx-auto mb-4"
      />
      <p className="text-gray-600">
        Our consulting services help businesses identify key opportunities for growth and efficiency through digital transformation, strategic planning, and process optimization.
      </p>
    </div>
    <div className="text-center p-6 bg-red-50 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <h3 className="text-2xl text-blue-700 font-bold mb-4">Custom Software Solutions</h3>
      <img
        src="https://www.sigmasolve.com/wp-content/uploads/2014/02/Custom-Software-Solutions-that-Integrate-Current-Programming.jpg"
        alt="Software Solutions"
        className="w-24 h-24 mx-auto mb-4"
      />
      <p className="text-gray-600">
        We create custom software that meets the unique needs of your business, ensuring that all technology solutions are scalable and integrated seamlessly with your existing systems.
      </p>
    </div>
    <div className="text-center p-6 bg-red-50 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <h3 className="text-2xl text-blue-700 font-bold mb-4">Cloud Services</h3>
      <img
        src="https://www.stratospherenetworks.com/blog/wp-content/uploads/2019/06/cloud-computing-concept-with-folders.jpg"
        alt="Cloud Services"
        className="w-24 h-24 mx-auto mb-4"
      />
      <p className="text-gray-600">
        Harness the power of the cloud to increase scalability, reduce costs, and improve accessibility across your business operations.
      </p>
    </div>
  </div>
</div>





                {/* Closing Section */}
                <div className="mt-16 bg-red-50 p-8 rounded-lg shadow-md text-center">
                    <h2 className="text-3xl text-blue-700 font-bold mb-4">
                        Let's Build the Future Together
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                        If you're ready to elevate your business with innovative solutions, STRATEGYZ is here to help. Contact us today to start your journey.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-3 bg-blue-700 text-white font-medium rounded-lg hover:opacity-75"
                    >
                        Get in Touch
                    </a>
                </div>
            </div>
        </div>
    )
}
