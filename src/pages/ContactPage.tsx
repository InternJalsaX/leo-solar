import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16 bg-white">
      
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded-full text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            DIRECT ENGINEERING HEADQUARTERS
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Contact LEO Solar Engineers
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">
            Direct communication channels for site audits, commercial proposals, grid compliance inquiries, and instant WhatsApp support.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Direct Communication Channels (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Action Box: Smart RFQ Direct Link */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-[#0077C8] text-white p-6 sm:p-8 rounded-2xl shadow-xl space-y-4 border border-slate-800">
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest font-mono">
                RECOMMENDED CONVERSION PATH
              </span>
              <h2 className="text-2xl font-extrabold font-heading text-white">
                Request a Custom Solar Engineering Brief
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Rather than sending a generic message, submit your facility parameters using our 6-step Smart RFQ wizard for a 3D LiDAR shade audit & DISCOM proposal.
              </p>
              <div>
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-extrabold rounded-xl shadow-md uppercase tracking-wider transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Launch Smart RFQ Wizard</span>
                </Link>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="bg-slate-50 hover:bg-slate-100 p-5 rounded-2xl border border-slate-200 space-y-2 transition-colors group"
              >
                <div className="p-3 bg-sky-50 text-[#0077C8] rounded-xl inline-block group-hover:bg-[#0077C8] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-slate-400 uppercase">DIRECT PHONE LINE</div>
                <div className="text-base font-extrabold text-slate-900">+91 98765 43210</div>
                <div className="text-xs text-slate-500">Mon - Sat: 9:00 AM - 7:00 PM</div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-50/60 hover:bg-emerald-100/60 p-5 rounded-2xl border border-emerald-200 space-y-2 transition-colors group"
              >
                <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl inline-block group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-emerald-700 uppercase font-bold">WHATSAPP DIRECT</div>
                <div className="text-base font-extrabold text-slate-900">Chat with Engineer</div>
                <div className="text-xs text-emerald-700 font-medium">Instant PDF proposal sharing</div>
              </a>

              {/* Email */}
              <a
                href="mailto:engineering@leosolar.com"
                className="bg-slate-50 hover:bg-slate-100 p-5 rounded-2xl border border-slate-200 space-y-2 transition-colors group"
              >
                <div className="p-3 bg-sky-50 text-[#0077C8] rounded-xl inline-block group-hover:bg-[#0077C8] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-slate-400 uppercase">OFFICIAL EMAIL</div>
                <div className="text-base font-extrabold text-slate-900">engineering@leosolar.com</div>
                <div className="text-xs text-slate-500">24-hour response guarantee</div>
              </a>

              {/* Hours */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                <div className="p-3 bg-amber-50 text-amber-800 rounded-xl inline-block">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-slate-400 uppercase">OFFICE HOURS</div>
                <div className="text-sm font-bold text-slate-900">Monday — Saturday</div>
                <div className="text-xs text-slate-500">9:00 AM — 7:00 PM IST</div>
              </div>

            </div>

          </div>

          {/* Location Map Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-amber-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-mono text-amber-400 uppercase">HEADQUARTERS LOCATION</span>
                  <div className="text-lg font-bold font-heading text-white">LEO Solar Towers</div>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                Road No. 12, Tech Zone, Jubilee Hills Landmark Region, Hyderabad, Telangana — 500034
              </p>

              {/* Simulated Map Visual */}
              <div className="h-64 rounded-xl overflow-hidden relative border border-slate-700 bg-slate-800">
                <iframe
                  title="LEO Solar Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.495034638706!2d78.407789!3d17.436214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97587c6e0001%3A0x8e83f2a5b6c7d8e0!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 grayscale opacity-80"
                  loading="lazy"
                ></iframe>
              </div>

              <div className="pt-2 text-center text-xs text-slate-400 font-mono">
                Regional offices in Visakhapatnam, Vijayawada, Bengaluru & Chennai.
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
