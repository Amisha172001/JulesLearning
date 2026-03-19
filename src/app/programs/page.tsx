'use client';

import React from 'react';
import { Baby, ToyBrick, GraduationCap, ClipboardCheck } from 'lucide-react';

const ProgramsPage = () => {
  const programs = [
    {
      title: 'Playgroup',
      age: '1.5 - 2.5 Years',
      icon: <Baby className="h-10 w-10 text-blue-500" />,
      color: 'bg-blue-50 border-blue-200',
      description: 'Focuses on social skills, basic motor development, and exploring new environments through play and sensory activities.',
      activities: ['Sensory Play', 'Nursery Rhymes', 'Social Interaction', 'Basic Motor Skills']
    },
    {
      title: 'Nursery',
      age: '2.5 - 3.5 Years',
      icon: <ToyBrick className="h-10 w-10 text-pink-500" />,
      color: 'bg-pink-50 border-pink-200',
      description: 'Introduces structured learning, language development, and early mathematics in a fun and engaging way.',
      activities: ['Language Arts', 'Early Math', 'Creative Arts', 'Group Activities']
    },
    {
      title: 'LKG / UKG',
      age: '3.5 - 5.5 Years',
      icon: <GraduationCap className="h-10 w-10 text-yellow-500" />,
      color: 'bg-yellow-50 border-yellow-200',
      description: 'Prepares children for formal schooling with an emphasis on reading, writing, and logical thinking.',
      activities: ['Reading Skills', 'Writing Skills', 'Problem Solving', 'General Knowledge']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-pink-50 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4 font-serif">Our Programs</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each stage of development is unique. Our programs are tailored to meet the needs of every child as they grow.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className={`border-2 rounded-3xl p-8 flex flex-col shadow-sm hover:shadow-lg transition-shadow overflow-hidden ${program.color}`}>
              <div className="mb-6 flex justify-between items-start">
                 <div className="bg-white p-4 rounded-2xl shadow-sm">
                   {program.icon}
                 </div>
                 <span className="bg-white px-3 py-1 rounded-full text-sm font-bold text-gray-600 shadow-sm border border-gray-100">
                   {program.age}
                 </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {program.description}
              </p>

              <div className="mt-auto">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                  <ClipboardCheck className="h-5 w-5 mr-2 text-green-500" /> Key Activities:
                </h4>
                <ul className="space-y-2">
                  {program.activities.map((act, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Highlight */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Holistic Development</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             <div className="p-6 bg-blue-500 rounded-2xl border border-blue-400 shadow-xl">
               <h3 className="text-xl font-bold mb-2">Cognitive</h3>
               <p className="text-blue-100 text-sm opacity-90">Building basic thinking and problem solving skills.</p>
             </div>
             <div className="p-6 bg-blue-500 rounded-2xl border border-blue-400 shadow-xl">
               <h3 className="text-xl font-bold mb-2">Social</h3>
               <p className="text-blue-100 text-sm opacity-90">Learning to share, cooperate, and communicate.</p>
             </div>
             <div className="p-6 bg-blue-500 rounded-2xl border border-blue-400 shadow-xl">
               <h3 className="text-xl font-bold mb-2">Physical</h3>
               <p className="text-blue-100 text-sm opacity-90">Developing fine and gross motor skills.</p>
             </div>
             <div className="p-6 bg-blue-500 rounded-2xl border border-blue-400 shadow-xl">
               <h3 className="text-xl font-bold mb-2">Emotional</h3>
               <p className="text-blue-100 text-sm opacity-90">Helping children understand and express emotions.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramsPage;
