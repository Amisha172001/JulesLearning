'use client';

import React from 'react';

const GalleryPage = () => {
  const images = [
    { id: 1, title: 'Annual Day Celebration', category: 'Events', color: 'bg-blue-200' },
    { id: 2, title: 'Art & Craft Workshop', category: 'Activities', color: 'bg-pink-200' },
    { id: 3, title: 'Outdoor Play Time', category: 'Sports', color: 'bg-yellow-200' },
    { id: 4, title: 'Music Class', category: 'Activities', color: 'bg-green-200' },
    { id: 5, title: 'Yoga Session', category: 'Health', color: 'bg-purple-200' },
    { id: 6, title: 'Storytelling Time', category: 'Education', color: 'bg-orange-200' },
    { id: 7, title: 'Science Fair', category: 'Events', color: 'bg-teal-200' },
    { id: 8, title: 'Picnic Day', category: 'Events', color: 'bg-red-200' },
    { id: 9, title: 'Graduation Day', category: 'Events', color: 'bg-indigo-200' },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-blue-50 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4 font-serif">Our Gallery</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Glimpses of our little stars in action. Capturing the joy of learning and growing.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image) => (
            <div key={image.id} className="group cursor-pointer overflow-hidden rounded-3xl bg-gray-100 shadow-md hover:shadow-xl transition-all">
              <div className={`${image.color} aspect-video relative flex items-center justify-center`}>
                <span className="text-gray-500 font-bold italic opacity-60">Photo placeholder</span>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6">
                   <span className="text-white font-bold text-lg mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">{image.title}</span>
                   <span className="text-blue-200 text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75 uppercase tracking-widest">{image.category}</span>
                </div>
              </div>
              <div className="p-4 bg-white border-t border-gray-100 flex justify-between items-center">
                <span className="font-semibold text-gray-800 text-sm">{image.title}</span>
                <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-full text-xs font-bold">{image.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Highlight (Optional/Placeholder) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Video Highlights</h2>
          <div className="aspect-video bg-gray-300 rounded-3xl flex items-center justify-center shadow-inner relative overflow-hidden group">
             <div className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-blue-600 border-b-[10px] border-b-transparent ml-1"></div>
             </div>
             <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-600 font-semibold">Video Placeholder</span>
          </div>
          <p className="mt-6 text-gray-600 italic">&quot;Seeing is believing. Take a virtual tour of our school.&quot;</p>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
