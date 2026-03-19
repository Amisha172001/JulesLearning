'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Shield, Users, BookOpen, Music, Palette, Camera } from 'lucide-react';

export default function Home() {
  const highlights = [
    {
      title: 'Safety First',
      description: 'CCTV monitored premises and child-safe environment.',
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      color: 'bg-blue-100',
    },
    {
      title: 'Experienced Teachers',
      description: 'Our educators are trained to handle children with care and patience.',
      icon: <Users className="h-8 w-8 text-yellow-500" />,
      color: 'bg-yellow-100',
    },
    {
      title: 'Fun Learning',
      description: 'Innovative curriculum that combines play with education.',
      icon: <Star className="h-8 w-8 text-pink-500" />,
      color: 'bg-pink-100',
    },
  ];

  const activities = [
    { name: 'Storytelling', icon: <BookOpen className="h-6 w-6" /> },
    { name: 'Music & Dance', icon: <Music className="h-6 w-6" /> },
    { name: 'Art & Craft', icon: <Palette className="h-6 w-6" /> },
    { name: 'Photography', icon: <Camera className="h-6 w-6" /> },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 animate-bounce delay-100">
            <Star className="text-yellow-300 h-12 w-12 fill-current" />
          </div>
          <div className="absolute top-40 right-20 animate-pulse">
            <Star className="text-pink-300 h-16 w-16 fill-current" />
          </div>
          <div className="absolute bottom-20 left-1/4 animate-bounce delay-300">
            <Star className="text-green-300 h-10 w-10 fill-current" />
          </div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif"
          >
            Learning with <span className="text-yellow-300 underline">Fun</span> and <span className="text-pink-300 underline">Care</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-blue-50 mb-8"
          >
            Little Stars Play School: Where your child&apos;s journey to discovery begins with love and laughter.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/admission"
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Enroll Now
            </Link>
            <Link
              href="/about"
              className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Little Stars?</h2>
            <div className="h-1 w-20 bg-blue-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className={`${item.color} p-8 rounded-3xl text-center border-2 border-transparent hover:border-blue-200 transition-all`}
              >
                <div className="inline-block p-4 bg-white rounded-2xl shadow-sm mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">A World of Playful Learning</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At Little Stars, we believe that children learn best when they are active, engaged, and having fun. Our activities are designed to stimulate curiosity and foster growth in every child.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm">
                    <div className="text-pink-500">{activity.icon}</div>
                    <span className="font-semibold text-gray-700">{activity.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-blue-200 rounded-3xl overflow-hidden shadow-lg transform translate-y-8">
                  <div className="w-full h-full flex items-center justify-center text-blue-500 font-bold">Image 1</div>
                </div>
                <div className="aspect-square bg-yellow-200 rounded-3xl overflow-hidden shadow-lg">
                  <div className="w-full h-full flex items-center justify-center text-yellow-600 font-bold">Image 2</div>
                </div>
                <div className="aspect-square bg-pink-200 rounded-3xl overflow-hidden shadow-lg transform translate-y-8">
                  <div className="w-full h-full flex items-center justify-center text-pink-500 font-bold">Image 3</div>
                </div>
                <div className="aspect-square bg-green-200 rounded-3xl overflow-hidden shadow-lg">
                  <div className="w-full h-full flex items-center justify-center text-green-600 font-bold">Image 4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-pink-500 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 italic">Ready to see your child shine like a star?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Admissions are now open for the upcoming session. Come and be a part of our happy family!
          </p>
          <Link
            href="/contact"
            className="bg-white text-pink-500 font-bold py-4 px-10 rounded-full text-xl hover:bg-gray-100 transition-all shadow-xl inline-block"
          >
            Visit Us Today
          </Link>
        </div>
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-pink-400 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-30"></div>
      </section>
    </div>
  );
}
