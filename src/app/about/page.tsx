'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

const AboutPage = () => {
  const teachers = [
    {
      name: 'Mrs. Sarah Johnson',
      role: 'Principal',
      bio: 'With 15 years of experience in early childhood education, Mrs. Johnson leads our school with passion.',
      image: 'Teacher 1',
      color: 'bg-blue-100'
    },
    {
      name: 'Ms. Emily Davis',
      role: 'Playgroup Lead',
      bio: 'Ms. Emily is known for her creative storytelling and patient approach with our youngest stars.',
      image: 'Teacher 2',
      color: 'bg-pink-100'
    },
    {
      name: 'Mrs. Priya Sharma',
      role: 'Nursery Teacher',
      bio: 'A specialist in Montessori methods, Mrs. Priya focuses on hands-on learning activities.',
      image: 'Teacher 3',
      color: 'bg-yellow-100'
    }
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-blue-50 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4 font-serif">About Little Stars</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nurturing young minds since 2010. We are more than just a school; we are a second home.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="aspect-video bg-yellow-100 rounded-3xl flex items-center justify-center text-yellow-600 font-bold shadow-inner">
                School Building Image
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Little Stars Play School was founded with a simple vision: to create a space where every child feels loved, valued, and encouraged to explore. We understand that the first few years of a child&apos;s life are crucial for their development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our campus is designed to be a vibrant, safe, and stimulating environment that sparks curiosity. From our colorful classrooms to our outdoor play area, every corner of Little Stars is built for discovery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white p-10 rounded-3xl shadow-sm border-t-4 border-blue-500"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide a high-quality, inclusive education that fosters creativity, critical thinking, and social-emotional growth in a safe and caring environment.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white p-10 rounded-3xl shadow-sm border-t-4 border-pink-500"
            >
              <div className="bg-pink-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-pink-500">
                <Eye className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading play school where children develop a lifelong love for learning and become confident, compassionate global citizens.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Educators</h2>
            <p className="text-gray-600">The heart and soul of Little Stars</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teachers.map((teacher, index) => (
              <div key={index} className="group">
                <div className={`${teacher.color} aspect-[4/5] rounded-3xl mb-6 relative overflow-hidden shadow-md transition-transform group-hover:-translate-y-2`}>
                   <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold italic">
                     {teacher.image}
                   </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
                <p className="text-blue-500 font-semibold mb-3">{teacher.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{teacher.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
