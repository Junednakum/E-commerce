/**
 * @file footer.jsx
 * @description Sleek global footer layout with links and legal footnotes
 */

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-dark-900 bg-dark-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <span className="text-xl font-bold tracking-tight text-white">
              Luxe<span className="text-gradient">Cart</span>
            </span>
            <p className="text-xs text-dark-400 max-w-xs">
              Scaffolded using highly optimized React architecture, Redux flow, and modern MySQL relational schemas. Designed for exceptional visuals and responsive UX.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Catalog</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/products" className="text-xs text-dark-400 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=Electronics" className="text-xs text-dark-400 hover:text-white transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=Accessories" className="text-xs text-dark-400 hover:text-white transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Customer Support</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <span className="text-xs text-dark-400 hover:text-white cursor-pointer">FAQs</span>
              </li>
              <li>
                <span className="text-xs text-dark-400 hover:text-white cursor-pointer">Shipping & Returns</span>
              </li>
              <li>
                <span className="text-xs text-dark-400 hover:text-white cursor-pointer">Privacy Policy</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Tech Stack</h3>
            <ul className="mt-4 space-y-2">
              <li className="text-xs text-dark-500">React + Vite</li>
              <li className="text-xs text-dark-500">Tailwind CSS</li>
              <li className="text-xs text-dark-500">Node.js + Express</li>
              <li className="text-xs text-dark-500">MySQL + Sequelize</li>
            </ul>
          </div>

        </div>

        <div className="mt-12 border-t border-dark-900/60 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-xs text-dark-500">
            &copy; {new Date().getFullYear()} LuxeCart. All rights reserved.
          </p>
          <p className="text-xs text-dark-600 mt-2 sm:mt-0">
            Designed for superior visual excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
export { Footer };
