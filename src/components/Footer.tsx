import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Star, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center">
              <Star className="h-6 w-6 text-yellow-300 fill-current" />
              <span className="ml-2 text-xl font-bold font-serif">Little Stars</span>
            </Link>
            <p className="mt-4 text-blue-100 text-sm">
              Providing a nurturing and fun environment for children to learn and grow.
              Learning with Fun and Care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 border-b border-blue-400 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-blue-100 hover:text-yellow-300 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/programs" className="text-blue-100 hover:text-yellow-300 transition-colors text-sm">Programs</Link></li>
              <li><Link href="/facilities" className="text-blue-100 hover:text-yellow-300 transition-colors text-sm">Facilities</Link></li>
              <li><Link href="/admission" className="text-blue-100 hover:text-yellow-300 transition-colors text-sm">Admissions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 border-b border-blue-400 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-yellow-300 flex-shrink-0" />
                <span className="text-blue-100 text-sm">123 Play Lane, Happy City, HC 12345</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-yellow-300 flex-shrink-0" />
                <span className="text-blue-100 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-yellow-300 flex-shrink-0" />
                <span className="text-blue-100 text-sm">hello@littlestars.com</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 border-b border-blue-400 pb-2 inline-block">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-blue-500 rounded-full hover:bg-yellow-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-blue-500 rounded-full hover:bg-yellow-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-blue-500 rounded-full hover:bg-yellow-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-blue-500 text-center">
          <p className="text-blue-200 text-xs text-center">
            &copy; {new Date().getFullYear()} Little Stars Play School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
