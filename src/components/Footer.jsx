import React from 'react';
import { GrFacebookOption, GrTwitter, GrLinkedinOption } from 'react-icons/gr';
import { RiInstagramFill } from "react-icons/ri";


function Footer() {
  const socialIcons = [
    { icon: GrFacebookOption, name: 'Facebook' },
    { icon: GrTwitter, name: 'Twitter' },
    { icon: GrLinkedinOption, name: 'LinkedIn' },
    { icon: RiInstagramFill, name: 'Instagram' },
  ];
  
  return (
    <footer 
      className="w-full mx-auto rounded-tr-4xl rounded-tl-4xl px-4 pt-16" 
      style={{ backgroundColor: '#DDEADE' }} 
    >
      <div 
        className="max-w-7xl mx-auto rounded-tl-[40px] rounded-tr-[40px] p-8 md:p-12 lg:p-16" 
      >
        <div className="grid grid-cols-1 md:grid-cols-4 ">
          
          <div className="col-span-1">
            <div className="flex items-center mb-6">
              <img 
            src="/logo.png" 
            alt="Mindveda Logo"
            className="w-15 h-15 mr-2 object-contain" 
        />
              <span className="text-xl  font-manrope" style={{ color: '#679F35' }}>
                Mindveda
              </span>
            </div>
            
            <p className="text-[#909090] text-sm mb-6 font-manrope leading-relaxed">
              Feel free to call us in working hours Mon - Fri [8:00 - 16:00]. Our team will be happy to help answer your queries.
            </p>
            
           
            <div className="flex space-x-3">
      {socialIcons.map((item, index) => (
        <a 
          key={index}
          href="#" 
          aria-label={item.name} 
          className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:opacity-80 transition"
          style={{ backgroundColor: '#6BA50F' }} 
        >
         
          <item.icon className="text-sm" /> 
        </a>
      ))}
    </div>
    
          </div>
          
          <div className="col-span-2 grid grid-cols-2 ml-25">
            <div>
              <h4 className="text-lg  mb-4 font-manrope text-black">Company</h4>
              <ul className="space-y-2 text-[#909090] text-sm font-manrope">
                {['Home', 'About Us', 'Courses', 'Programs'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-gray-900 transition">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg mb-4  font-manrope text-black">Services</h4>
              <ul className="space-y-2 text-[#909090] text-sm font-manrope">
                {['Individual Therapy', 'Group Therapy', 'Family Counseling', 'Couples Counseling'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-gray-900 transition">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-lg  mb-4 font-manrope text-black">Subscribe To Newsletter</h4>
            
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="py-3 px-4 rounded-full w-90 h-15 border-none bg-white text-gray-700 font-manrope shadow-md"
              />
              <button 
                type="submit" 
                className="w-30 py-4 px-4 rounded-full  font-marcellus text-gray-800 shadow-md hover:brightness-105 transition"
                style={{ backgroundColor: '#D8FF9A' }} 
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-[#F0FFD9]">
          <p className="text-center text-black text-sm font-manrope">
            Copyright © 2026 Mindveda.     |
          </p>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;