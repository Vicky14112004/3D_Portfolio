import React from "react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-transparent py-8 text-center text-white relative z-10">
      {/* Social Icons */}
      <div className="flex justify-center items-center gap-20 mb-4">
        <a
          href="https://www.instagram.com/_its.vikey_"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition-colors duration-300 text-2xl"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.linkedin.com/in/vignesh-v-506a12255/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition-colors duration-300 text-2xl"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/Vicky14112004"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-400 transition-colors duration-300 text-2xl"
        >
          <FaGithub />
        </a>
      </div>

      {/* Footer Text */}
      <p className="text-sm text-gray-400">
        Content owned & managed by <span className="text-white font-semibold">Vignesh V</span>
      </p>
      <p className="text-xs text-gray-500 mt-1">
        © {new Date().getFullYear()} – All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
