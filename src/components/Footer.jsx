import { motion } from "framer-motion";
import { Leaf, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 relative overflow-hidden">
      {/* 1. Final CTA Block */}
      <motion.div
        className="bg-gray-950/70 py-16 px-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-6">
            Ready to Experience{" "}
            <span className="text-agro-accent">Premium Quality?</span>
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Connecting global markets with India's agricultural excellence. Get
            a quote or explore our catalogue today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/products"
              className="bg-white text-gray-950 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-3 shadow-xl hover:scale-105 text-base"
            >
              Browse Catalogue <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="bg-agro-primary text-white px-10 py-4 rounded-full font-bold hover:bg-agro-dark transition-all flex items-center justify-center gap-3 shadow-xl hover:scale-105 text-base"
            >
              Contact Us Today <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* 2. Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Leaf className="h-9 w-9 text-green-700" />
              <span className="text-3xl font-heading font-bold text-white">
                globalPlanet
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Sourcing India's agricultural excellence. Delivering with trust
              and global standards.
            </p>

            {/* Social Links (Custom SVGs - no external icon bugs) */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61596804741990"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white transition-all"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/global-planet-products-export/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white transition-all"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="https://x.com/globalplanetInd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/globalplanetindia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white transition-all"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="hover:text-agro-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-agro-accent transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/certifications"
                  className="hover:text-agro-accent transition-colors"
                >
                  Certifications
                </Link>
              </li>
              <li>
                <Link
                  to="/sustainability"
                  className="hover:text-agro-accent transition-colors"
                >
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Categories */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">
              Top Commodities
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/products?category=Rice"
                  className="hover:text-agro-accent transition-colors"
                >
                  Premium Basmati Rice
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Spices"
                  className="hover:text-agro-accent transition-colors"
                >
                  Indian Spices
                </Link>
              </li>
              <li>
                <Link
                  to={`/products?category=${encodeURIComponent("Cereals & Pulses")}`}
                  className="hover:text-agro-accent transition-colors"
                >
                  Cereals & Pulses
                </Link>
              </li>
              <li>
                <Link
                  to={`/products?category=${encodeURIComponent("Soy Products")}`}
                  className="hover:text-agro-accent transition-colors"
                >
                  Soy Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">
              Headquarters
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  className="text-agro-accent flex-shrink-0 mt-1"
                  size={20}
                />
                <span className="text-gray-400 text-sm">
                  10/18, Yeshwant Niwas Road, Near Ankur Hospital, Indore,
                  Madhya Pradesh, 452003
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-agro-accent flex-shrink-0" size={20} />
                <a
                  href="tel:+917987360432"
                  className="text-gray-400 text-sm hover:text-agro-accent transition-colors"
                >
                  +91 7987360432
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="text-agro-accent flex-shrink-0 mt-0.5"
                  size={20}
                />
                <div className="flex flex-col space-y-1 text-gray-400 text-sm">
                  <a
                    href="mailto:export@globalplanet.in"
                    className="hover:text-agro-accent transition-colors"
                  >
                    export@globalplanet.in
                  </a>
                  <a
                    href="mailto:globalplanetindia@gmail.com"
                    className="hover:text-agro-accent transition-colors"
                  >
                    globalplanetindia@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Global Planet Products Export Pvt.
            Ltd. All rights reserved.
          </p>
          {/* <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
