import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaDiscord, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-blue-500 text-black">
            <div className="mx-auto w-full max-w-screen-xl p-6 py-8">
                <div className="md:flex md:justify-between">
                    {/* Logo Section */}
                    <div className="mb-6 md:mb-0">
                        <Link to="/" className="flex items-center">
                            <img
                                src="http://www.datwebdigital.com/DWD/wp-content/uploads/2012/06/logo-design.jpg"
                                className="mr-3 h-16"
                                alt="Logo"
                            />
                        </Link>
                    </div>

                    {/* Links Sections */}
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        <div>
                            <h2 className="mb-4 text-lg font-semibold uppercase text-orange-700">Resources</h2>
                            <ul className="space-y-2 text-black-200">
                                <li>
                                    <Link to="/" className="hover:text-yello-300">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/about" className="hover:text-yellow-300">
                                        About
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="mb-4 text-lg font-semibold uppercase  text-orange-700">Follow Us</h2>
                            <ul className="space-y-2 text-black-200">
                                <li>
                                    <a
                                        href="https://github.com/BishnupriyaPatra"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="hover:text-yellow-300"
                                    >
                                        <FaGithub className="inline mr-2" /> Github
                                    </a>
                                </li>
                                <li>
                                    <Link to="/" className="hover:text-yellow-300">
                                        <FaDiscord className="inline mr-2" /> Discord
                                    </Link>
                                </li>
                            </ul>
                        </div>

                       
                    </div>
                </div>

                {/* Divider */}
                <hr className="my-6 border-gray-400 sm:mx-auto lg:my-8" />

                {/* Bottom Section */}
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-300 sm:text-center">
                        © 2003 BishnuTheGreat. All Rights Reserved.
                    </span>
                   
                </div>
            </div>
        </footer>
    );
}
