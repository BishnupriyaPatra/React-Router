import React,{useEffect,useState} from 'react';
import { Link } from "react-router-dom";

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "https://healingspringswellness.com/wp-content/uploads/2020/12/AdobeStock_354245058.jpeg",
    "https://www.shutterstock.com/image-photo/group-colleagues-engaging-discussion-during-260nw-2461746317.jpg",
    "https://images.idgesg.net/images/article/2019/08/thumbs-up_happy-employees_binary_diversity_motivated-staff_happy-people_by-peopleimages-getty-100809698-large.jpg",
    "https://img.freepik.com/premium-photo/diverse-team-posing-front-office-building-company-advertising-ad-marketing-hr-employees_717737-8792.jpg",
  ];

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };


  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top smoothly when the page loads

    const autoSlide = setInterval(() => {
      handleNext();
    }, 5000); // Automatically switch images every 5 seconds

    return () => clearInterval(autoSlide); // Cleanup interval on component unmount
  }, []);


  


  return (
    <div className="homepage">
      {/* Header */}
      <header className="bg-blue-900 text-white py-4">
        <h1 className="text-center text-3xl font-bold">Welcome to CodeCrafters Hub</h1>
      </header>

      {/* Slider Section */}
      <section className="slider bg-gray-100 py-6">
      <div className="container mx-auto max-w-screen-lg px-4">
        <div className="relative overflow-hidden">
          <img
            src={images[currentIndex]}
            alt={`Slider ${currentIndex + 1}`}
            className="w-full h-80 object-cover rounded-lg shadow-md"
          />
          <h2 className="absolute bottom-4 left-4 bg-blue-900 text-white px-4 py-2 rounded-md">
            Welcome to CodeCrafters Hub!
          </h2>
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-blue-900 text-white px-3 py-2 rounded-full shadow-md hover:bg-blue-700"
          >
            &lt;
          </button>
          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blue-900 text-white px-3 py-2 rounded-full shadow-md hover:bg-blue-700"
          >
            &gt;
          </button>
        </div>
      </div>
    </section>

      {/* Welcome Section */}
      <section className="welcome py-10 bg-red-50">
      <div className="container mx-auto max-w-screen-lg px-4 flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl font-bold text-blue-900">Discover Our Vision</h2>
          <p className="mt-4 text-lg text-gray-700">
            At CodeCrafters Hub, we deliver cutting-edge solutions tailored to meet the needs of our clients. Join us
            on a journey of innovation, collaboration, and success.
          </p>
          <div className="flex justify-center lg:justify-start mt-4">
            {/* When clicked, scroll to the Contact Us section */}
            <Link
              to="/contact#contact-us"
              className="inline-block px-10 py-3 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-700 transition ease-in-out duration-300"
            >
              Contact Us to Join
            </Link>
          </div>
        </div>
        <div className="lg:w-1/2 mt-6 lg:mt-0">
          <img
            src="https://elements-video-cover-images-0.imgix.net/files/0f2863a9-3f4a-4bb9-8407-c77f767f8a76/inline_image_preview.jpg?auto=compress%2Cformat&fit=min&h=900&w=1600&s=86d7a8b085bb945750db38137f4e52eb"
            alt="Welcome"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>





      {/* Services Section */}
      <section className="services py-10 bg-gray-100">
        <div className="container mx-auto max-w-screen-lg px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-900">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {[
              {
                title: "Web Development",
                description: "Building responsive, user-friendly websites tailored to your needs.",
                image: "https://w3-lab.com/wp-content/uploads/2019/12/Get-the-Most-Fancied-Web-Development-Services-min-scaled.jpg",
              },
              {
                title: "App Development",
                description: "Creating mobile applications with a seamless user experience.",
                image: "https://webonology.ca/wp-content/uploads/2023/09/App-Development-Service-Toronto-1-1.jpg",
              },
              {
                title: "Digital Marketing",
                description: "Enhancing your online presence with expert marketing strategies.",
                image: "https://www.jcount.com/wp-content/uploads/2017/08/digital-marketing.jpg",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="service-card w-full p-6 bg-white shadow-lg rounded-lg relative overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:border-4 hover:border-blue-300"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-32 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-blue-700">{service.title}</h3>
                <p className="mt-4 text-gray-600">{service.description}</p>
                <Link
                  to="/service"
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition duration-300 inline-block"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients bg-gray-100 py-10">
  <div className="container mx-auto max-w-screen-lg px-4">
    <h2 className="text-3xl font-bold text-blue-900 text-center">What Our Clients Say</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {[
        {
          name: "John Doe",
          imageUrl:
            "https://www.allprodad.com/wp-content/uploads/2021/03/05-12-21-happy-people.jpg",
          review: "The team provided outstanding service and met all our requirements on time.",
        },
        {
          name: "Jane Smith",
          imageUrl:
            "https://imageproxy.viewbook.com/403cfdfe1628678449e4b1ec3351655a_hd.jpg?fit=max&h=1280&w=1280",
          review: "Fantastic experience! They transformed our ideas into reality.",
        },
        {
          name: "Alice Johnson",
          imageUrl:
            "https://www.lensmen.ie/wp-content/uploads/2015/02/Profile-Portrait-Photographer-in-Dublin-Ireland..jpg",
          review: "Highly professional and detail-oriented. I am impressed by their dedication.",
        },
        {
          name: "Michael Brown",
          imageUrl:
            "https://c.pxhere.com/photos/76/4e/business_people_meeting_office_work_corporate_job_male-1079382.jpg!d",
          review: "Exceptional customer service and technical expertise. Highly recommended!",
        },
        {
          name: "Emily Davis",
          imageUrl:
            "https://c.pxhere.com/photos/9e/4b/laugh_boy_young_people_friendly_person_man_teenager_human-947178.jpg!d",
          review: "A truly innovative team that delivered beyond my expectations.",
        },
        {
          name: "David Wilson",
          imageUrl:
            "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/15345c41332353.57a1ce9141249.jpg",
          review: "Their expertise and commitment to quality are second to none.",
        },
      ].map((client, index) => (
        <div
          key={index}
          className="card p-6 bg-white shadow-lg rounded-lg flex flex-col items-center text-center border-2 border-blue-300 transition-transform duration-300 transform hover:scale-105 hover:shadow-2xl"
        >
          <img
            src={client.imageUrl}
            alt={client.name}
            className="w-24 h-24 rounded-full shadow-md transition-transform duration-300 transform hover:scale-110"
          />
          <p className="mt-4 text-lg font-medium text-gray-700">{`"${client.review}"`}</p>
          <span className="mt-2 text-blue-700 font-semibold">- {client.name}</span>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Who We Are Section */}
      <section className="who-we-are py-10">
  <div className="container mx-auto max-w-screen-lg px-4">
    <div
      className="p-6 bg-red-50 border border-blue-300 rounded-lg shadow-lg hover:shadow-xl transition-transform transform hover:scale-105"
    >
      <h2 className="text-3xl font-bold text-center text-blue-900">
        Who We Are
      </h2>
      <p className="mt-4 text-lg text-gray-800 text-center">
        We are a passionate team committed to providing innovative solutions
        and unmatched services. With years of experience in diverse industries,
        we aim to exceed your expectations by delivering exceptional results.
      </p>
      <ul className="mt-4 text-gray-700 text-left lg:text-center space-y-2">
        <li className="flex items-center space-x-2">
          <span className="text-blue-500">&#8226;</span>
          <span>Delivering innovative solutions tailored to your needs.</span>
        </li>
        <li className="flex items-center space-x-2">
          <span className="text-blue-500">&#8226;</span>
          <span>Experienced professionals driven by excellence.</span>
        </li>
        <li className="flex items-center space-x-2">
          <span className="text-blue-500">&#8226;</span>
          <span>Your success is our priority!</span>
        </li>
      </ul>
    </div>
  </div>
</section>

    </div>
  );
}
