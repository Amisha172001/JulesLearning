'use client';

import React from 'react';
import { Home, ShieldCheck, Gamepad2, Bus, Star, Music, BookOpen, Coffee } from 'lucide-react';

const FacilitiesPage = () => {
  const facilities = [
    {
      title: 'Safe Classrooms',
      description: 'Spacious, well-ventilated classrooms with child-safe furniture.',
      icon: <Home className="h-8 w-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'CCTV Security',
      description: '24/7 CCTV monitoring across the campus for maximum safety.',
      icon: <ShieldCheck className="h-8 w-8" />,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      title: 'Play Areas',
      description: 'Both indoor and outdoor play zones with high-quality play equipment.',
      icon: <Gamepad2 className="h-8 w-8" />,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Transport Facility',
      description: 'Safe and comfortable school vans with GPS tracking.',
      icon: <Bus className="h-8 w-8" />,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      title: 'Music & Dance Room',
      description: 'Dedicated studio for exploring creative arts and movement.',
      icon: <Music className="h-8 w-8" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Library',
      description: 'A cozy corner filled with colorful books to inspire reading.',
      icon: <BookOpen className="h-8 w-8" />,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
    {
      title: 'Hygienic Cafe',
      description: 'Healthy snacks and clean drinking water provided daily.',
      icon: <Coffee className="h-8 w-8" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Experienced Nurses',
      description: 'Trained medical staff available for first-aid and care.',
      icon: <Star className="h-8 w-8" />,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100',
    }
  ];

  return (
    <div className="bg-white pb-20">
      {/* Page Header */}
      <section className="bg-green-50 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-green-600 mb-4 font-serif">Our Facilities</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide top-notch facilities to ensure a comfortable and safe learning environment.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((facility, index) => (
            <div key={index} className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border-b-4 border-gray-100 hover:border-blue-300 hover:shadow-xl transition-all group">
              <div className={`${facility.bgColor} ${facility.color} p-5 rounded-2xl mb-6 transition-transform group-hover:scale-110`}>
                {facility.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{facility.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Highlight */}
      <section className="mt-12 max-w-7xl mx-auto px-4">
        <div className="bg-yellow-100 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="md:w-2/3 relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Child&apos;s Safety is Our Priority</h2>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-700">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white mr-3 text-xs">✓</div>
                Child-safe infrastructure with rounded edges.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white mr-3 text-xs">✓</div>
                Regular fire drills and safety workshops.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white mr-3 text-xs">✓</div>
                Verified staff with background checks.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white mr-3 text-xs">✓</div>
                Filtered drinking water and sanitized washrooms.
              </li>
            </ul>
          </div>
          <div className="md:w-1/3 flex justify-center relative z-10">
             <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center shadow-lg border-8 border-yellow-200">
                <ShieldCheck className="w-24 h-24 text-yellow-500" />
             </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-yellow-200 rounded-full opacity-50"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-yellow-200 rounded-full opacity-50"></div>
        </div>
      </section>
    </div>
  );
};

export default FacilitiesPage;
