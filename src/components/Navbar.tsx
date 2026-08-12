import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  Calculator, 
  Send,
  ArrowRight,
  Home as HomeIcon,
  Building2,
  Factory,
  SunMedium,
  Zap,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { solutionsData } from '../data/solutionsData';
import { PillButton } from './ui/pill-button';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.solutions'), path: '/solutions', hasDropdown: true },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.calculator'), path: '/calculator' },
    { name: t('nav.process'), path: '/process' },
    { name: t('nav.faqs'), path: '/faqs' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.insights'), path: '/insights' },
    { name: t('nav.contact'), path: '/contact' }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <HomeIcon className="w-4 h-4 text-[#0077C8]" />;
      case 'Building2': return <Building2 className="w-4 h-4 text-[#0077C8]" />;
      case 'Factory': return <Factory className="w-4 h-4 text-[#0077C8]" />;
      case 'SunMedium': return <SunMedium className="w-4 h-4 text-[#0077C8]" />;
      case 'Zap': return <Zap className="w-4 h-4 text-[#0077C8]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4 text-[#0077C8]" />;
      default: return <Zap className="w-4 h-4 text-[#0077C8]" />;
    }
  };

  return (
    <>
      {/* Top Engineering Utility Bar (Desktop) */}
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-xs py-2 px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 text-slate-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              ISO 9001:2015 & MNRE Approved Engineering Partner
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">25-Year Performance Guarantee Standard</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91 98765 43210</span>
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Persistent Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b ${
        isScrolled ? 'shadow-md border-slate-200 py-3' : 'border-slate-100 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center focus:outline-none">
              <Logo />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path || 
                  (link.path !== '/' && location.pathname.startsWith(link.path));

                if (link.hasDropdown) {
                  return (
                    <div 
                      key={link.name} 
                      className="relative"
                      onMouseEnter={() => setSolutionsDropdownOpen(true)}
                      onMouseLeave={() => setSolutionsDropdownOpen(false)}
                    >
                      <button
                        onClick={() => navigate('/solutions')}
                        className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                          isActive 
                            ? 'text-[#0077C8] bg-slate-50' 
                            : 'text-slate-700 hover:text-[#0077C8] hover:bg-slate-50'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${solutionsDropdownOpen ? 'rotate-180 text-[#0077C8]' : 'text-slate-400'}`} />
                      </button>

                      {/* Mega Menu Dropdown */}
                      {solutionsDropdownOpen && (
                        <div className="absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-3 mt-1 grid grid-cols-1 gap-1 animate-fade-in z-50">
                          <div className="px-3 py-2 border-b border-slate-100 mb-1">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                              Solar Solutions Portfolio
                            </span>
                          </div>
                          {solutionsData.map((sol) => (
                            <Link
                              key={sol.id}
                              to={`/solutions#${sol.id}`}
                              className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                            >
                              <div className="p-2 rounded-md bg-slate-100 group-hover:bg-sky-50 transition-colors mt-0.5">
                                {getIcon(sol.iconName)}
                              </div>
                              <div>
                                <div className="text-sm font-bold text-slate-900 group-hover:text-[#0077C8] transition-colors">
                                  {sol.title}
                                </div>
                                <div className="text-xs text-slate-500 line-clamp-1">
                                  {sol.capacityRange} • {sol.targetAudience.split(',')[0]}
                                </div>
                              </div>
                            </Link>
                          ))}
                          <div className="pt-2 border-t border-slate-100 mt-1 px-2">
                            <Link 
                              to="/solutions"
                              className="flex items-center justify-between text-xs font-bold text-[#0077C8] hover:underline py-1"
                            >
                              <span>Explore All Engineering Solutions</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                      isActive 
                        ? 'text-[#0077C8] bg-sky-50/70 font-bold' 
                        : 'text-slate-700 hover:text-[#0077C8] hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Language Switcher (jalsy-i18n) */}
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
                className="px-3 py-1.5 text-xs font-extrabold rounded-full border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer font-mono"
                title="Switch Language / భాషను మార్చండి"
              >
                <span className={language === 'en' ? 'text-[#0077C8] font-black' : 'text-slate-500'}>EN</span>
                <span className="text-slate-300">|</span>
                <span className={language === 'te' ? 'text-[#0077C8] font-black' : 'text-slate-500'}>తెలుగు</span>
              </button>

              <Link
                to="/calculator"
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-[#0077C8] bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors border border-slate-200"
              >
                <Calculator className="w-4 h-4 text-[#0077C8]" />
                <span>{t('nav.calculator')}</span>
              </Link>
              <PillButton to="/request-quote" variant="filled" size="sm">
                {t('nav.getQuote').toUpperCase()}
              </PillButton>
            </div>

            {/* Mobile Action Buttons */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
                className="px-2.5 py-1 text-xs font-extrabold rounded-full border border-slate-300 bg-slate-50 text-slate-800 font-mono"
              >
                {language === 'en' ? 'తెలుగు' : 'EN'}
              </button>

              <Link
                to="/request-quote"
                className="px-3 py-1.5 text-xs font-extrabold text-white bg-[#0077C8] rounded-md"
              >
                QUOTE
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg focus:outline-none"
                aria-label="Toggle navigation drawer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 animate-fade-in">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-3 text-base font-bold rounded-lg ${
                    location.pathname === link.path
                      ? 'text-[#0077C8] bg-sky-50'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
                <Link
                  to="/calculator"
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold text-slate-800 bg-slate-100 rounded-lg"
                >
                  <Calculator className="w-4 h-4 text-[#F5A623]" />
                  <span>Solar Savings Calculator</span>
                </Link>
                <Link
                  to="/request-quote"
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-extrabold text-white bg-[#0077C8] rounded-lg uppercase tracking-wider"
                >
                  <Send className="w-4 h-4" />
                  <span>GET A FREE QUOTE</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Actions Bar (As explicitly required) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-2xl flex items-center justify-between gap-2">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-[11px] font-bold border border-emerald-200 active:scale-95 transition-transform"
        >
          <MessageSquare className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/calculator"
          className="flex-1 flex flex-col items-center justify-center py-1.5 bg-amber-50 text-amber-900 rounded-lg text-[11px] font-bold border border-amber-200 active:scale-95 transition-transform"
        >
          <Calculator className="w-4 h-4 text-[#F5A623] mb-0.5" />
          <span>Calculator</span>
        </Link>
        <Link
          to="/request-quote"
          className="flex-1 flex flex-col items-center justify-center py-1.5 bg-[#0077C8] text-white rounded-lg text-[11px] font-extrabold shadow-md active:scale-95 transition-transform"
        >
          <Send className="w-4 h-4 mb-0.5" />
          <span>Get Quote</span>
        </Link>
      </div>
    </>
  );
};
