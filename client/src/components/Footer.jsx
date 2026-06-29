import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaHeart } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { navLinks, socialLinks, siteData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light-bg dark:bg-dark-bg border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="hero" smooth={true} duration={500} className="cursor-pointer">
              <span className="text-3xl font-bold gradient-text">{siteData.brandName}</span>
            </Link>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              {siteData.brandDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary 
                      transition-colors duration-300 cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
              Connect With Me
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-lg bg-white dark:bg-dark-surface 
                    text-gray-600 dark:text-gray-400 hover:text-primary
                    border border-gray-200 dark:border-gray-700
                    hover:border-primary/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Email: JAYNAIK419@gmail.com
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-center md:text-left">
              © {currentYear} Jay Naik. All rights reserved.
            </p>
            <p className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
              Made with <FaHeart className="text-red-500" /> using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <Link to="hero" smooth={true} duration={500}>
          <motion.button
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full bg-gradient-to-r from-primary to-secondary 
              text-white shadow-lg hover:shadow-primary/50 transition-shadow duration-300"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={24} />
          </motion.button>
        </Link>
      </motion.div>
    </footer>
  );
};

export default Footer;
