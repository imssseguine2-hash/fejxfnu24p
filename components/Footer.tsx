
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <h2 className="text-3xl font-bold text-indigo-400">Gopiy Blog</h2>
            <p className="text-gray-400 text-base">
              Your ultimate source for news, reviews, and guides on the best free online games.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Categories</h3>
                <ul className="mt-4 space-y-4">
                  {CATEGORIES.slice(0, 5).map((cat) => (
                    <li key={cat.slug}>
                      <Link to={cat.categoryPath} className="text-base text-gray-300 hover:text-white transition duration-300">{cat.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">More Categories</h3>
                <ul className="mt-4 space-y-4">
                  {CATEGORIES.slice(5).map((cat) => (
                    <li key={cat.slug}>
                      <Link to={cat.categoryPath} className="text-base text-gray-300 hover:text-white transition duration-300">{cat.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/about" className="text-base text-gray-300 hover:text-white transition duration-300">About</Link></li>
                  <li><Link to="/contact" className="text-base text-gray-300 hover:text-white transition duration-300">Contact</Link></li>
                  <li><a href="https://gopiy.com" target="_blank" rel="noopener noreferrer" className="text-base text-gray-300 hover:text-white transition duration-300">Play on Gopiy</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {currentYear} Gopiy – All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
