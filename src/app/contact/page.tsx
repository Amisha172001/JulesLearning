'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact Form Submitted:', formData);
    alert('Message sent successfully! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 91234 56789'],
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'Email Us',
      details: ['hello@littlestars.com', 'admissions@littlestars.com'],
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Visit Us',
      details: ['123 Play Lane, Happy City,', 'HC 12345'],
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'School Hours',
      details: ['Mon - Fri: 8:00 AM - 2:00 PM', 'Sat: 8:00 AM - 12:00 PM'],
      color: 'bg-green-100 text-green-600'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-blue-50 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4 font-serif">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you. Get in touch with us today!
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <div key={index} className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm text-center hover:shadow-md transition-shadow">
                <div className={`${info.color} w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                   {info.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">{info.title}</h3>
                {info.details.map((line, i) => (
                  <p key={i} className="text-gray-600 text-sm">{line}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-12 bg-gray-50 rounded-[3rem] overflow-hidden shadow-inner">
             {/* Map Placeholder */}
             <div className="lg:w-1/2 min-h-[400px] bg-blue-100 relative flex items-center justify-center p-8">
                <div className="text-center">
                   <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                      <MapPin className="h-10 w-10 text-red-500" />
                   </div>
                   <h3 className="text-2xl font-bold text-gray-800 mb-2">Google Map Integration</h3>
                   <p className="text-gray-600 mb-6 italic">School Location would be displayed here</p>
                   <a
                     href="https://maps.google.com"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="bg-white text-blue-600 font-bold py-2 px-6 rounded-full shadow-sm hover:bg-gray-50 transition-colors"
                   >
                     View on Google Maps
                   </a>
                </div>
                {/* Decorative dots */}
                <div className="absolute top-10 right-10 grid grid-cols-3 gap-2 opacity-20">
                   {[...Array(9)].map((_, i) => <div key={i} className="w-2 h-2 bg-blue-600 rounded-full"></div>)}
                </div>
             </div>

             {/* Contact Form */}
             <div className="lg:w-1/2 p-8 md:p-12">
                <div className="flex items-center gap-3 mb-8">
                   <MessageCircle className="h-8 w-8 text-blue-500" />
                   <h2 className="text-3xl font-bold text-gray-900">Send us a Message</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                         <label htmlFor="name" className="text-sm font-semibold text-gray-700">Your Name *</label>
                         <input
                           type="text"
                           id="name"
                           name="name"
                           required
                           value={formData.name}
                           onChange={handleChange}
                           className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                         />
                      </div>
                      <div className="flex flex-col gap-2">
                         <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address *</label>
                         <input
                           type="email"
                           id="email"
                           name="email"
                           required
                           value={formData.email}
                           onChange={handleChange}
                           className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                         />
                      </div>
                   </div>
                   <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                      />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label htmlFor="subject" className="text-sm font-semibold text-gray-700">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                      />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-semibold text-gray-700">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white resize-none"
                      ></textarea>
                   </div>
                   <button
                     type="submit"
                     className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all shadow-lg flex items-center justify-center gap-2"
                   >
                     <Send className="h-5 w-5" /> Send Message
                   </button>
                </form>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
