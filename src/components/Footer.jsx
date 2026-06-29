import React from 'react';
import { Mail, Phone, MapPin, Sparkles, Navigation, Globe } from 'lucide-react';

export default function Footer() {
  const coordinators = [
    { name: "Ms. Irine Claudia (English)", phone: "8618554358" },
    { name: "Ms. Akanksha Agrawal (Hindi)", phone: "9074619085" },
    { name: "Mr. Bharat Hardikar (Sanskrit)", phone: "8951861781" },
    { name: "Ms. Amruta Harish (Science)", phone: "9008789932" },
  ];

  return (
    <footer id="contact" className="relative bg-[#050505] text-[#e0ffff]/80 pt-20 pb-8 border-t border-[#00f3ff]/10">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-[#00f3ff]/[0.02] to-transparent pointer-events-none" />

      <div className="container-width relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-[#e0ffff]/5">
        
        {/* About column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#00f3ff]" />
            <span className="font-cinzel text-xl font-bold text-white tracking-widest">SRISHTI 5.0</span>
          </div>
          <p className="font-raleway text-xs leading-relaxed text-[#e0ffff]/65 max-w-sm">
            Srishti Season 5.0 is the premier inter-school festival hosted by Delhi Public School Electronic City, celebrating creative brilliance, talent, and mathematical ingenuity.
          </p>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-[#00f3ff] shrink-0" />
              <span>Survey no.33, Bettadasanapura, Begur Hobli, Bengaluru, Karnataka 560068</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-[#00f3ff] shrink-0" />
              <a href="mailto:srishti@dpsecity.com" className="hover:text-[#00f3ff] transition-colors underline">
                srishti@dpsecity.com
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <Globe className="w-4 h-4 text-[#00f3ff] shrink-0" />
              <a href="https://www.dpsecity.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f3ff] transition-colors underline">
                dpsecity.com
              </a>
            </div>
          </div>
        </div>

        {/* Contacts Column */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-cinzel text-base font-bold text-white tracking-wide border-b border-[#00f3ff]/20 pb-2">
            Teacher Contacts
          </h3>
          <div className="grid grid-cols-1 gap-4 font-mono text-xs">
            {coordinators.map((c, i) => (
              <div key={i} className="flex justify-between items-center border-b border-[#e0ffff]/5 pb-1">
                <span className="text-[#e0ffff]/65">{c.name}</span>
                <a href={`tel:${c.phone}`} className="text-[#00f3ff] hover:underline font-semibold flex items-center space-x-1">
                  <Phone className="w-3 h-3 mr-1" /> {c.phone}
                </a>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-white/40 italic">
            *For other specific events, check details inside the event rules.
          </p>
        </div>

        {/* Interactive map column */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-cinzel text-base font-bold text-white tracking-wide border-b border-[#00f3ff]/20 pb-2 flex items-center gap-2">
            <Navigation className="w-4 h-4 text-[#00f3ff]" /> Location Map
          </h3>
          <div className="w-full h-44 rounded-lg overflow-hidden border border-[#00f3ff]/20 relative shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.919864273574!2d77.6406981!3d12.8484666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13636f88ef09%3A0xe54e300de4b3bf52!2sDelhi%20Public%20School%2C%20Electronic%20City!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%) brightness(90%)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Delhi Public School Electronic City Map"
            />
          </div>
        </div>

      </div>

      {/* Copyright branding details */}
      <div className="container-width relative z-10 pt-8 flex flex-col md:flex-row justify-between items-center text-center gap-4 text-[10px] font-mono text-[#e0ffff]/40">
        <div>
          &copy; {new Date().getFullYear()} Delhi Public School Electronic City, Bangalore. All Rights Reserved.
        </div>
        <div className="flex items-center space-x-2">
          <span>Designed with</span>
          <span className="text-[#00f3ff]">&hearts;</span>
          <span>in Dark Gold Shimmer</span>
        </div>
      </div>
    </footer>
  );
}
