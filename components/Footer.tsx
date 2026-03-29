import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full bg-[#121212] py-8 text-center text-white/50 border-t border-white/5 font-inter z-20 relative text-sm tracking-wide">
      <p>&copy; {currentYear} Badhan Chowdhury. All rights reserved.</p>
    </footer>
  );
}
