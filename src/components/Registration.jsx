import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clipboard, Copy, Calculator, CreditCard, ExternalLink, Mail, CheckCircle } from 'lucide-react';
import { eventsData } from '../data/eventsData';

export default function Registration() {
  const [copiedField, setCopiedField] = useState(null);
  
  // Interactive Calculator State
  const [schoolName, setSchoolName] = useState('');
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [simulatorSubmitted, setSimulatorSubmitted] = useState(false);

  const bankDetails = {
    accountName: "Delhi Public School Electronic City",
    bankName: "Canara Bank",
    branch: "Niladri Branch",
    accountNo: "3006101007678",
    ifsc: "CNRB0003006",
    accountType: "SB General Account"
  };

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const toggleEventSelection = (eventId) => {
    if (selectedEvents.includes(eventId)) {
      setSelectedEvents(selectedEvents.filter(id => id !== eventId));
    } else {
      setSelectedEvents([...selectedEvents, eventId]);
    }
  };

  // Calculate pricing
  const calculateTotal = () => {
    let total = 0;
    selectedEvents.forEach(id => {
      const event = eventsData.find(e => e.id === id);
      if (event) {
        total += event.type === 'Individual' ? 300 : 750;
      }
    });
    return total;
  };

  const handleSimulatorSubmit = (e) => {
    e.preventDefault();
    if (!schoolName || selectedEvents.length === 0) return;
    setSimulatorSubmitted(true);
  };

  const handleResetSimulator = () => {
    setSchoolName('');
    setSelectedEvents([]);
    setSimulatorSubmitted(false);
  };

  const registrationSteps = [
    {
      title: "Select Competitions",
      desc: "Find events that match your students' grades (VI-XII). Ensure each student participates in only one event."
    },
    {
      title: "Calculate & Pay",
      desc: "Individual events are Rs. 300/- each; group events are Rs. 750/- each. Pay via online bank transfer to Canara Bank."
    },
    {
      title: "Submit Google Form",
      desc: "Complete the registration form for your chosen events. The specific Google Form link for each event can be found inside its details popup by clicking the 'REGISTER FOR EVENT' button."
    },
    {
      title: "Email Bonafide & Proof",
      desc: "Email a Bonafide letter signed by your Principal with participant details and a payment screenshot to srishti@dpsecity.com."
    }
  ];

  return (
    <section id="register" className="relative py-24 bg-[#070707] border-t border-[#00f3ff]/10">
      <div className="container-width relative z-10">
        
        {/* Section Title */}
        <div className="text-center space-y-6 mb-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00f3ff]">
            Registration Process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-cinzel">
            Registration Steps
          </h2>
          <div className="w-24 h-[1.5px] bg-[#00f3ff] mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Instructions and Bank Card (Left Column) */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Step-by-Step Visual Indicators */}
            <div className="space-y-8">
              <h3 className="font-cinzel text-xl font-bold text-white mb-4">
                How to Register
              </h3>
              
              <div className="space-y-4">
                {registrationSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border border-[#00f3ff]/40 flex items-center justify-center font-mono text-xs text-[#00f3ff] font-bold bg-[#00f3ff]/5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-cinzel text-sm font-semibold text-[#fff] tracking-wide">
                        {step.title}
                      </h4>
                      <p className="font-raleway text-xs text-[#e0ffff]/70 mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Bank Details Card */}
            <div className="glass-panel p-8 bg-gradient-to-br from-[#12100e] to-[#050505] border-[#00f3ff]/25 relative overflow-hidden rounded-xl shadow-lg">
              {/* Card microchip visual */}
              <div className="absolute top-6 right-6 w-10 h-8 bg-gradient-to-br from-[#dfbc5e] to-[#8c712b]/50 rounded-md opacity-30 border border-[#00f3ff]/40" />
              
              <div className="flex items-center space-x-2 text-[#00f3ff] mb-6">
                <CreditCard className="w-5 h-5" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold">CANARA BANK PAYMENT DETAILS</span>
              </div>

              <div className="space-y-6 font-mono text-xs text-[#e0ffff]/80">
                {/* Account Name */}
                <div className="flex justify-between items-center border-b border-[#00f3ff]/10 pb-2">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider">Account Name</span>
                    <span className="text-sm font-semibold text-white">{bankDetails.accountName}</span>
                  </div>
                  <button 
                    onClick={() => handleCopy(bankDetails.accountName, 'name')}
                    className="p-1 text-[#00f3ff] hover:text-white transition-colors"
                  >
                    {copiedField === 'name' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Account Number */}
                <div className="flex justify-between items-center border-b border-[#00f3ff]/10 pb-2">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider">Account Number</span>
                    <span className="text-base font-semibold text-white tracking-widest">{bankDetails.accountNo}</span>
                  </div>
                  <button 
                    onClick={() => handleCopy(bankDetails.accountNo, 'acc')}
                    className="p-1 text-[#00f3ff] hover:text-white transition-colors"
                  >
                    {copiedField === 'acc' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* IFSC Code */}
                <div className="flex justify-between items-center border-b border-[#00f3ff]/10 pb-2">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider">IFSC Code</span>
                    <span className="text-sm font-semibold text-[#00f3ff] tracking-widest">{bankDetails.ifsc}</span>
                  </div>
                  <button 
                    onClick={() => handleCopy(bankDetails.ifsc, 'ifsc')}
                    className="p-1 text-[#00f3ff] hover:text-white transition-colors"
                  >
                    {copiedField === 'ifsc' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Account Type & Branch */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider">Account Type</span>
                    <span className="text-xs text-white">{bankDetails.accountType}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider">Branch</span>
                    <span className="text-xs text-white">{bankDetails.branch}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Email instructions */}
            <div className="glass-panel p-4 bg-white/[0.01] border-[#00f3ff]/10 text-xs flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#00f3ff] mt-0.5" />
              <div className="font-raleway text-[#e0ffff]/75">
                <strong>Submission Email:</strong> After completing the bank transfer, email the Principal's Bonafide participant list and receipt screenshot to <a href={`mailto:srishti@dpsecity.com`} className="text-[#00f3ff] underline font-mono">srishti@dpsecity.com</a>.
              </div>
            </div>

          </div>

          {/* Fee Calculator (Right Column) */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-8 md:p-10 bg-white/[0.01] border-[#00f3ff]/15 rounded-xl relative h-full flex flex-col">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00f3ff]/30 to-transparent" />
              
              <div className="flex items-center space-x-2 text-[#00f3ff] mb-6 shrink-0">
                <Calculator className="w-5 h-5" />
                <h3 className="font-cinzel text-xl font-bold text-white">Fee Calculator</h3>
              </div>

              <div className="space-y-6 flex-1 flex flex-col">
                {/* Events Checklist Selection */}
                <div className="space-y-2 flex-1 flex flex-col min-h-0">
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#e0ffff]/70 mb-2 shrink-0">Select Events to Calculate Fee</label>
                  <div className="flex-1 overflow-y-auto border border-[#00f3ff]/10 rounded bg-[#0d0d0d] p-3 space-y-2 custom-scrollbar min-h-[300px]">
                    {eventsData.map((ev) => {
                      const isSelected = selectedEvents.includes(ev.id);
                      const price = ev.type === 'Individual' ? 300 : 750;
                      return (
                        <div
                          key={ev.id}
                          onClick={() => toggleEventSelection(ev.id)}
                          className={`flex items-center justify-between p-2 rounded cursor-pointer border transition-all ${
                            isSelected
                              ? 'bg-[#00f3ff]/10 border-[#00f3ff]/50 text-white'
                              : 'border-transparent text-[#e0ffff]/65 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center space-x-3 flex-1 min-w-0 pr-2">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
                              isSelected ? 'border-[#00f3ff] bg-[#00f3ff]' : 'border-white/20 bg-transparent'
                            }`}>
                              {isSelected && <Check className="w-3 h-3 text-[#060606] stroke-[3]" />}
                            </div>
                            <span className="font-raleway text-xs font-medium text-left truncate">{ev.name} <span className="font-mono text-[9px] opacity-60">({ev.eligibility})</span></span>
                          </div>
                          <span className="font-mono text-xs text-[#00f3ff] font-semibold shrink-0">₹{price}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t border-[#00f3ff]/10 pt-4 space-y-4 shrink-0">
                  <div className="flex justify-between font-mono text-xs text-[#e0ffff]/60">
                    <span>Events Selected:</span>
                    <span>{selectedEvents.length}</span>
                  </div>
                  <div className="flex justify-between font-cinzel text-lg text-white font-bold border-b border-[#00f3ff]/10 pb-4">
                    <span>Total Registration Fee:</span>
                    <span className="text-[#00f3ff]">₹{calculateTotal()}</span>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
