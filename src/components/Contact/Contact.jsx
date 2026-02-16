import React, { useState, useRef, useEffect } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // Loading state
  const form = useRef();

  // Scroll to top when this component is mounted
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top smoothly when page loads
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple email validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.name || !formData.email || !formData.message) {
      setError("All fields are required. Please fill out the form completely.");
      return;
    }
    if (!emailPattern.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true); // Show loading state

    emailjs
      .sendForm("service_t7sl5eb", "template_h7h7xpr", form.current, "AxzPm5YStmpa-5cmd")
      .then(
        (result) => {
          alert("Message Sent!", result.text);
          setFormData({ name: "", email: "", message: "" }); // Reset form after success
          setLoading(false); // Hide loading state
        },
        (error) => {
          alert("Error in sending message:", error.text);
          setLoading(false); // Hide loading state
        }
      );
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white shadow-lg rounded-lg p-8 flex flex-col md:flex-row">
        {/* Left Section */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <h1 className="text-4xl font-bold text-blue-800 mb-4">Get in Touch</h1>
          <p className="text-gray-700 mb-6">
            Have questions or need assistance? Fill out the form, and we'll get back to you shortly!
          </p>
          <img
            src="https://img.freepik.com/free-vector/contact-us-concept-illustration_114360-2299.jpg"
            alt="Contact"
            className="w-64 md:w-80 rounded-lg shadow-md"
          />
        </div>

        {/* Right Section (Form) */}
        <form
          ref={form}
          onSubmit={handleSubmit}
          className="flex-1 bg-gray-50 rounded-lg shadow-inner p-6"
        >
          {error && (
            <div className="text-red-500 text-sm font-semibold mb-4">
              {error}
            </div>
          )}

          {/* Name Field */}
          <div className="mb-4">
            <label htmlFor="name" className="text-gray-600 font-medium">
              Full Name
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg mt-2 shadow-sm">
              <span className="px-3 text-gray-400">
                <i className="fas fa-user"></i>
              </span>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="mb-4">
            <label htmlFor="email" className="text-gray-600 font-medium">
              Email
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg mt-2 shadow-sm">
              <span className="px-3 text-gray-400">
                <i className="fas fa-envelope"></i>
              </span>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="johndoe@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Message Field */}
          <div className="mb-4">
            <label htmlFor="message" className="text-gray-600 font-medium">
              Message
            </label>
            <div className="flex items-start border border-gray-300 rounded-lg mt-2 shadow-sm">
              <span className="px-3 text-gray-400 pt-2">
                <i className="fas fa-comment-dots"></i>
              </span>
              <textarea
                name="message"
                id="message"
                placeholder="Your message..."
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full py-3 px-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-200"
          >
            {loading ? (
              <span>Sending...</span>
            ) : (
              <span>Send Message</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
