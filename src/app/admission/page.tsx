'use client';

import React, { useState } from 'react';
import { ClipboardList, FileCheck, Calendar, Info, Send } from 'lucide-react';

const AdmissionPage = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    gender: '',
    parentName: '',
    contactNumber: '',
    email: '',
    program: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Admission Form Submitted:', formData);
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({
      studentName: '',
      dateOfBirth: '',
      gender: '',
      parentName: '',
      contactNumber: '',
      email: '',
      program: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const documents = [
    'Birth Certificate (Original + Photocopy)',
    '4 Recent Passport-size Photographs of the Child',
    'Address Proof (Aadhar Card / Electricity Bill)',
    'Immunization / Vaccination Record',
    "Parents' Aadhar Card Copies",
    'Previous School Report (if applicable)'
  ];

  return (
    <div className="bg-white pb-20">
      {/* Page Header */}
      <section className="bg-yellow-50 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4 font-serif">Admission Process</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take the first step towards your child&apos;s bright future. Simple and transparent admissions.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row gap-12">
        {/* Admission Info & Documents */}
        <div className="lg:w-1/3 order-2 lg:order-1">
          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 mb-8 shadow-sm">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500 text-white rounded-lg">
                   <ClipboardList className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Required Documents</h3>
             </div>
             <ul className="space-y-4">
               {documents.map((doc, index) => (
                 <li key={index} className="flex items-start text-gray-600 text-sm">
                   <FileCheck className="h-5 w-5 mr-3 text-green-500 flex-shrink-0" />
                   {doc}
                 </li>
               ))}
             </ul>
          </div>

          <div className="bg-pink-50 p-8 rounded-3xl border border-pink-100 shadow-sm">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-pink-500 text-white rounded-lg">
                   <Info className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Important Note</h3>
             </div>
             <p className="text-gray-600 text-sm leading-relaxed mb-4">
               Little Stars follows an inclusive admission policy. Admissions are subject to availability of seats in each program.
             </p>
             <div className="flex items-center text-pink-600 font-bold">
                <Calendar className="h-5 w-5 mr-2" /> Session 2024-25
             </div>
          </div>
        </div>

        {/* Online Admission Form */}
        <div className="lg:w-2/3 order-1 lg:order-2">
           <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-gray-100">
             <h2 className="text-3xl font-bold text-gray-900 mb-8">Admission Enquiry Form</h2>
             <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="studentName" className="font-semibold text-gray-700 text-sm">Student&apos;s Full Name *</label>
                  <input
                    type="text"
                    id="studentName"
                    name="studentName"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="dateOfBirth" className="font-semibold text-gray-700 text-sm">Date of Birth *</label>
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    required
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="gender" className="font-semibold text-gray-700 text-sm">Gender *</label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Boy</option>
                    <option value="female">Girl</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="program" className="font-semibold text-gray-700 text-sm">Program Interested *</label>
                  <select
                    id="program"
                    name="program"
                    required
                    value={formData.program}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  >
                    <option value="">Select Program</option>
                    <option value="playgroup">Playgroup</option>
                    <option value="nursery">Nursery</option>
                    <option value="lkg">LKG</option>
                    <option value="ukg">UKG</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="parentName" className="font-semibold text-gray-700 text-sm">Parent&apos;s Full Name *</label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    required
                    value={formData.parentName}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contactNumber" className="font-semibold text-gray-700 text-sm">Contact Number *</label>
                  <input
                    type="tel"
                    id="contactNumber"
                    name="contactNumber"
                    required
                    value={formData.contactNumber}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label htmlFor="email" className="font-semibold text-gray-700 text-sm">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label htmlFor="message" className="font-semibold text-gray-700 text-sm">Message / Any Specific Query</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <div className="md:col-span-2 mt-4">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="h-5 w-5" /> Submit Enquiry
                  </button>
                </div>
             </form>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionPage;
