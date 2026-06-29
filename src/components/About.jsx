import React from 'react';
import { motion } from 'framer-motion';
import { Info, HelpCircle, ShieldAlert, Users, Award } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const generalRules = [
    {
      icon: <Users className="w-5 h-5 text-[#00f3ff]" />,
      text: "Designed exclusively for students from Grades VI to XII.",
    },
    {
      icon: <Info className="w-5 h-5 text-[#00f3ff]" />,
      text: "Each student can participate in only one event.",
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-[#00f3ff]" />,
      text: "Wear school uniform (or prepared costumes) and school ID cards at all times.",
    },
    {
      icon: <HelpCircle className="w-5 h-5 text-[#00f3ff]" />,
      text: "Each school can be accompanied by at most two teachers-in-charge.",
    },
    {
      icon: <Award className="w-5 h-5 text-[#00f3ff]" />,
      text: "Winners receive Certificates of Excellence & Trophies. All participants receive Participation Certificates.",
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#070707] border-y border-[#00f3ff]/10">
      <div className="container-width">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Welcome Message Column (Left) */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00f3ff]">
                Welcome Note
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-cinzel">
                A Splash of Creativity
              </h2>
            </div>
            
            <div className="font-garamond text-lg md:text-2xl text-[#e0ffff]/90 leading-loose space-y-8 tracking-wide">
              <p>
                "Delhi Public School Electronic City is absolutely thrilled to extend a heartfelt invitation to your esteemed institution for the Inter-School Fest – Srishti: A Splash of Creativity!"
              </p>
              <p>
                "Envision a day where imagination knows no bounds, and every moment promises a burst of innovation, passion and talent, where colours breathe life onto a canvas, melodies spark emotions, and remarkable thoughts blossom. A celebration where passion isn’t just seen — it’s felt in every moment."
              </p>
              <p>
                "At Srishti, it’s not just about winning; it’s about pushing boundaries, sharing ideas, and leaving a lasting mark. Get ready for an exhilarating journey brimming with dynamic activities, all designed to challenge and inspire the next generation of thinkers, artists, and leaders."
              </p>
            </div>

            <div className="pt-4 border-t border-[#00f3ff]/10">
              <h4 className="font-cinzel text-lg font-semibold text-[#fff]">
                Anupama Ramachandra
              </h4>
              <p className="font-mono text-xs uppercase tracking-wider text-[#00f3ff]">
                Principal, DPS Electronic City
              </p>
            </div>
          </motion.div>

          {/* General Rules & Details Column (Right) */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-8">
            {/* Rules Card */}
            <div className="glass-panel p-8 bg-white/[0.01] relative overflow-hidden">
              {/* Gold light effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f3ff]/5 blur-3xl rounded-full" />
              
              <h3 className="font-cinzel text-xl font-bold text-[#fff] mb-6 flex items-center gap-3">
                General Instructions
              </h3>
              
              <ul className="space-y-6">
                {generalRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">{rule.icon}</div>
                    <span className="font-raleway text-sm md:text-base leading-relaxed text-[#e0ffff]/80">
                      {rule.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schedule Summary Card */}
            <div className="glass-panel p-6 bg-[#00f3ff]/[0.02] border-[#00f3ff]/30 relative">
              <h3 className="font-cinzel text-lg font-bold text-[#fff] mb-4">
                Key Dates & Timeline
              </h3>
              <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between border-b border-[#00f3ff]/10 pb-2">
                  <span className="text-[#e0ffff]/60">Registration Deadline:</span>
                  <span className="text-[#00f3ff] font-semibold">10 Oct 2025</span>
                </div>
                <div className="flex justify-between border-b border-[#00f3ff]/10 pb-2">
                  <span className="text-[#e0ffff]/60">Reporting & Confirmation:</span>
                  <span>29 Oct 2025 (8:30 AM)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#e0ffff]/60">Events Commencement:</span>
                  <span>29 Oct 2025 (9:00 AM)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
