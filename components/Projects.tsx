'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Project Management System',
    description: 'A full-stack web application to manage projects, tasks, and teams with authentication and role-based access control.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Node.js', 'MongoDB'],
    year: '2025',
  },
  {
    title: 'Blog Management System',
    description: 'Dynamic blogging platform with authentication, comment system, and CRUD operations with modern UI improvements.',
    tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Vue.js'],
    year: '2024',
  },
  {
    title: 'Business Website (Client Project)',
    description: 'Responsive and SEO-friendly company website with modern UI and fast performance.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React'],
    year: '2024',
  },
  {
    title: 'Admin Dashboard Panel',
    description: 'Advanced admin panel with data visualization, user management, and optimized backend workflows.',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery', 'TypeScript'],
    year: '2023',
  },
  {
    title: 'Portfolio Website',
    description: 'Personal developer portfolio with smooth UI, responsive layout, and modern frontend practices.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Vue.js / React'],
    year: '2023',
  },
];

export default function Projects() {
  return (
    <section className="relative w-full bg-[#121212] py-32 px-6 md:px-12 font-inter z-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-wider uppercase">SELECTED WORK</h3>
          <p className="text-white/50 text-lg max-w-xl">
            A collection of projects showcasing my expertise in full-stack web development, modern frontend frameworks, and scalable backend systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden hover:bg-white/[0.05] transition-colors duration-500"
            >
              {/* Subtle hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="flex justify-between items-start mb-12 relative z-10">
                <span className="text-sm font-medium text-white/40 tracking-wider">
                  {project.year}
                </span>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white border-transition duration-500 group-hover:scale-110">
                  <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-500" />
                </div>
              </div>

              <div className="relative z-10">
                <h4 className="text-2xl font-semibold text-white mb-3 tracking-wide group-hover:text-emerald-300 transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-white/60 font-light leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 rounded-full text-xs font-medium text-white/50 bg-white/5 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
