'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Mail, Phone, MapPin } from 'lucide-react';

const skills = [
  'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Vue.js', 'Tailwind CSS',
  'PHP', 'MySQL', 'CodeIgniter', 
  'Computer Hardware & Networking', 'Presentation Skills', 'Computer Basics'
];

export default function Details() {
  return (
    <section className="relative w-full bg-[#121212] py-24 px-6 md:px-12 font-inter z-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Experience */}
        <div className="lg:col-span-7 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-6 h-6 text-emerald-400" />
              <h3 className="text-3xl font-bold text-white uppercase tracking-wider">WORK EXPERIENCE</h3>
            </div>
            
            <div className="relative pl-8 border-l border-white/10 before:absolute before:left-[-5px] before:top-2 before:w-2.5 before:h-2.5 before:bg-emerald-400 before:rounded-full">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h4 className="text-2xl font-semibold text-white">Web Developer</h4>
                <span className="text-white/50 text-sm font-medium tracking-wider mt-1 md:mt-0">2024 – Present</span>
              </div>
              <p className="text-emerald-300 font-medium mb-6">Go Digital Web</p>
              
              <ul className="space-y-3 text-white/70 font-light">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  Develop and maintain web applications and websites.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  Build responsive user interfaces using HTML, CSS, Bootstrap, and JavaScript.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  Work on backend development using PHP and MySQL.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  Optimize website performance and fix bugs.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  Manage hosting, deployment, and basic server configurations.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                  Collaborate on client requirements and deliver technical solutions.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Skills & Contact */}
        <div className="lg:col-span-5 space-y-12">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-5 h-5 text-blue-400" />
              <h3 className="text-2xl font-bold text-white uppercase tracking-wider">SKILLS</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-white/70 bg-white/5 border border-white/5 flex items-center gap-2"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-2xl font-bold text-white uppercase tracking-wider">CONTACT</h3>
            </div>
            
            <ul className="space-y-4 text-white/70 font-light">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-emerald-400" />
                </div>
                <span>+91-9832242787</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <a href="mailto:iambadhanchowdhury@gmail.com" className="hover:text-white transition-colors">
                  iambadhanchowdhury@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-orange-400" />
                </div>
                <span className="mt-2">
                  Chayan Para, Siliguri<br />
                  Dist: Jalpaiguri<br />
                  West Bengal – 734006
                </span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
