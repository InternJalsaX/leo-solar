import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { solutionsData } from '../data/solutionsData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-2.5 rounded-lg inline-block shadow-sm">
              <Logo />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              LEO Solar is a premier energy technology and solar engineering enterprise delivering high-efficiency turnkey PV infrastructure for commercial, industrial, and luxury residential clients.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-xs font-semibold text-slate-300 rounded-full border border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                ISO 9001:2015 Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-xs font-semibold text-slate-300 rounded-full border border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0077C8]" />
                MNRE Approved Channel Partner
              </span>
            </div>
          </div>

          {/* Direct Navigation */}
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Home Gateway</Link></li>
              <li><Link to="/solutions" className="hover:text-amber-400 transition-colors">Solar Solutions</Link></li>
              <li><Link to="/projects" className="hover:text-amber-400 transition-colors">Engineering Portfolio</Link></li>
              <li><Link to="/calculator" className="hover:text-amber-400 transition-colors">Solar Savings Calculator</Link></li>
              <li><Link to="/process" className="hover:text-amber-400 transition-colors">Customer Process</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">About LEO Solar</Link></li>
              <li><Link to="/insights" className="hover:text-amber-400 transition-colors">Editorial Insights</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contact Engineering Team</Link></li>
            </ul>
          </div>

          {/* Solutions Direct Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              {solutionsData.map((sol) => (
                <li key={sol.id}>
                  <Link to={`/solutions#${sol.id}`} className="hover:text-[#0077C8] transition-colors flex items-center gap-1">
                    <span>{sol.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono mb-4">
              Headquarters
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>LEO Solar Towers, Road No. 12, Tech Zone, Hyderabad, TG 500034</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href="mailto:engineering@leosolar.com" className="hover:text-white transition-colors">engineering@leosolar.com</a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
              </li>
            </ul>

            <div className="mt-5">
              <Link 
                to="/request-quote"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0077C8] hover:bg-[#005FA3] text-white text-xs font-bold rounded-lg transition-colors"
              >
                <span>Smart RFQ Request</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} LEO Solar Enterprises. All rights reserved. Precision Solar Engineering & Infrastructure.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Grid Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
