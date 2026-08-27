import {
  Calculator,
  Calendar,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  Mail, MapPin,
  Menu,
  Moon,
  Phone,
  PlusCircle,
  Send, Shield,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Users,
  X
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

const VEHICLE_TYPES = [
  { 
    id: 'sports', 
    name: 'Sports Car (e.g. Porsche 911 GT3)', 
    rate: 250, 
    hp: '502 HP',
    speed: '2.7s (0-60)',
    trans: 'PDK Auto',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 'luxury', 
    name: 'Luxury Sedan (e.g. BMW M5 Comp)', 
    rate: 180, 
    hp: '617 HP',
    speed: '3.1s (0-60)',
    trans: '8-Speed',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80' 
  },
  { 
    id: 'suv', 
    name: 'Performance SUV (e.g. Audi RS Q8)', 
    rate: 200, 
    hp: '591 HP',
    speed: '3.7s (0-60)',
    trans: 'Quattro',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80' 
  }
];

const EXTRAS_OPTIONS = [
  { id: 'insurance', name: 'Full Coverage Insurance', pricePerDay: 30, description: 'Zero liability for accidental damage' },
  { id: 'gps', name: 'Satellite GPS Navigation', pricePerDay: 10, description: 'Real-time traffic and offline maps' },
  { id: 'childSeat', name: 'Premium Child Seat', pricePerDay: 15, description: 'Safety certified for all ages' },
  { id: 'addDriver', name: 'Additional Driver Pass', pricePerDay: 20, description: 'Allow a second person to drive' }
];

const FAQS = [
  {
    q: "What are the age requirements to rent a performance vehicle?",
    a: "Drivers must be at least 21 years of age for standard luxury models and 25 years of age for top-tier supercars with a valid driver's license."
  },
  {
    q: "Is there a security deposit required upon pickup?",
    a: "Yes, a refundable security deposit is placed as a hold on your credit card at pickup and released within 48 hours after vehicle return."
  },
  {
    q: "What is your daily mileage limit?",
    a: "All rentals include 150 complimentary miles per day. Additional mileage packages can be added during your reservation."
  },
  {
    q: "Can I request airport vehicle delivery?",
    a: "Absolutely. We offer white-glove VIP delivery and terminal pickup at all major regional international airports."
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_TYPES[0]);
  const [pickupDate, setPickupDate] = useState('2026-09-01');
  const [returnDate, setReturnDate] = useState('2026-09-04');
  const [selectedExtras, setSelectedExtras] = useState<string[]>(['insurance']);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const calculateDays = () => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = end.getTime() - start.getTime();
    const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  };

  const daysCount = calculateDays();
  const baseVehicleCost = selectedVehicle.rate * daysCount;
  
  const extrasCost = selectedExtras.reduce((acc, extraId) => {
    const option = EXTRAS_OPTIONS.find(e => e.id === extraId);
    return acc + (option ? option.pricePerDay * daysCount : 0);
  }, 0);

  const rawTotal = baseVehicleCost + extrasCost;
  const discountAmount = rawTotal * appliedDiscount;
  const finalTotal = rawTotal - discountAmount;

  const toggleExtra = (id: string) => {
    setSelectedExtras(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'VELOCITY25') {
      setAppliedDiscount(0.25);
    } else {
      alert('Invalid Promo Code. Try VELOCITY25 for 25% off!');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about-us' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Reservation', href: '#reservation' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 overflow-x-hidden selection:bg-amber-500 selection:text-slate-950 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* STICKY NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? darkMode 
            ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3' 
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xl py-3'
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group min-w-0">
            <div className="p-2 bg-amber-500 rounded-xl text-slate-950 font-black group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 shrink-0">
              <Car className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <span className="text-xl sm:text-2xl font-black tracking-wider bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent truncate">
              VELOCITY
            </span>
          </a>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden lg:flex items-center space-x-8 font-semibold text-sm">
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className={`transition-colors duration-300 ${darkMode ? 'hover:text-amber-400' : 'hover:text-amber-600'}`}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleDarkMode}
              className={`p-2 sm:p-2.5 rounded-full transition-all duration-300 transform active:scale-90 hover:scale-110 ${
                darkMode ? 'bg-slate-800 hover:bg-slate-700 text-amber-400' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* HAMBURGER TOGGLE FOR MOBILE */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 sm:p-2.5 rounded-xl border transition-all active:scale-95 ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
              }`}
              aria-label="Toggle Mobile Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-500" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER MENU */}
        {mobileMenuOpen && (
          <div className={`lg:hidden px-6 pt-4 pb-6 border-b transition-all duration-300 ${
            darkMode ? 'bg-slate-950/95 border-slate-800 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-900'
          }`}>
            <div className="flex flex-col space-y-4 font-bold text-sm">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1 border-b transition-colors ${darkMode ? 'border-slate-800/40 hover:text-amber-400' : 'border-slate-200 hover:text-amber-600'}`}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-6 animate-pulse hover:scale-105 transition-transform duration-300 cursor-pointer">
              <Sparkles className="w-3.5 h-3.5 shrink-0" /> <span className="truncate">LUXURY & PERFORMANCE RENTALS</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6 tracking-tight break-words">
              Drive The <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent">Extraordinary.</span>
            </h1>
            <p className={`text-sm sm:text-base mb-8 max-w-xl leading-relaxed break-words ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Unrivaled performance, dynamic pricing calculations, and zero hidden fees. Experience seamless booking for high-end luxury vehicles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#reservation" 
                className="group relative px-6 py-3.5 sm:px-8 sm:py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/25 active:scale-95 text-center text-sm sm:text-base"
              >
                <span className="flex items-center justify-center gap-2">
                  Reserve Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </a>
              <a 
                href="#about-us" 
                className={`px-6 py-3.5 sm:px-8 sm:py-4 border rounded-xl font-bold transition-all duration-300 transform hover:-translate-y-1 active:scale-95 text-center text-sm sm:text-base ${
                  darkMode ? 'border-slate-800 hover:border-amber-500 hover:bg-slate-900 text-slate-200' : 'border-slate-300 hover:border-amber-500 hover:bg-white text-slate-800'
                }`}
              >
                Discover Story
              </a>
            </div>
          </div>
          
          <div className="relative animate-float mt-6 lg:mt-0">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-amber-700 rounded-3xl blur-2xl opacity-20" />
            <img 
              src={selectedVehicle.image} 
              alt="Luxury Vehicle" 
              className={`relative rounded-2xl sm:rounded-3xl object-cover w-full h-[260px] sm:h-[380px] lg:h-[420px] shadow-2xl border transition-all duration-700 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}
            />
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about-us" className={`py-16 sm:py-24 px-4 sm:px-6 ${darkMode ? 'bg-slate-900/50 border-slate-800/80' : 'bg-slate-100 border-slate-200'} border-y`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 hover:border-amber-500/50 hover:scale-[1.02] ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 mb-2 sm:mb-3" />
                <h3 className="text-2xl sm:text-3xl font-black mb-1">10+ Years</h3>
                <p className={`text-[10px] sm:text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Pioneering High-End Luxury Mobility</p>
              </div>
              <div className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 hover:border-amber-500/50 hover:scale-[1.02] ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 mb-2 sm:mb-3" />
                <h3 className="text-2xl sm:text-3xl font-black mb-1">50,000+</h3>
                <p className={`text-[10px] sm:text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Satisfied Clients Worldwide</p>
              </div>
              <div className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 hover:border-amber-500/50 hover:scale-[1.02] ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 mb-2 sm:mb-3" />
                <h3 className="text-2xl sm:text-3xl font-black mb-1">100%</h3>
                <p className={`text-[10px] sm:text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Comprehensive Vehicle Protection</p>
              </div>
              <div className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 hover:border-amber-500/50 hover:scale-[1.02] ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Car className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 mb-2 sm:mb-3" />
                <h3 className="text-2xl sm:text-3xl font-black mb-1">150+ Fleet</h3>
                <p className={`text-[10px] sm:text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Exotic & Performance Models</p>
              </div>
            </div>

            <div className="min-w-0">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-3 hover:scale-105 transition-transform duration-300">
                ABOUT VELOCITY
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 leading-tight break-words">Redefining Premium Auto Mobility</h2>
              <p className={`text-xs sm:text-base mb-4 sm:mb-6 leading-relaxed break-words ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Founded with a passion for automotive excellence, Velocity provides seamless access to the world’s finest luxury sedans, exotic sports cars, and high-performance SUVs.
              </p>
              <p className={`text-xs sm:text-base mb-6 sm:mb-8 leading-relaxed break-words ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Whether you need a statement vehicle for an executive trip, a weekend getaway, or a special occasion, our fleet ensures safety and style.
              </p>
              <a href="#fleet" className="inline-flex items-center gap-2 text-amber-500 font-bold hover:gap-3 transition-all duration-300 text-sm">
                Explore Fleet Specs <ChevronRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED FLEET CATALOG */}
      <section id="fleet" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-3 hover:scale-105 transition-transform duration-300">
            EXOTIC FLEET
          </span>
          <h2 className="text-2xl sm:text-4xl font-black mb-3 sm:mb-4">Choose Your Driving Experience</h2>
          <p className={`text-xs sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Every vehicle in our fleet is white-glove inspected and detailed prior to delivery.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {VEHICLE_TYPES.map((car) => (
            <div 
              key={car.id} 
              className={`rounded-2xl sm:rounded-3xl border overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                darkMode ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img 
                  src={car.image} 
                  alt={car.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 font-black text-xs border border-amber-500/20 animate-pulse">
                  ${car.rate}/day
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-bold mb-4 line-clamp-1">{car.name}</h3>
                
                <div className={`grid grid-cols-3 gap-2 py-3 border-y text-[10px] sm:text-xs mb-6 ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'}`}>
                  <div>
                    <span className={`block font-bold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>{car.hp}</span>
                    Power
                  </div>
                  <div>
                    <span className={`block font-bold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>{car.speed}</span>
                    Accel
                  </div>
                  <div>
                    <span className={`block font-bold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>{car.trans}</span>
                    Gearbox
                  </div>
                </div>

                <a 
                  href="#reservation"
                  onClick={() => setSelectedVehicle(car)}
                  className="block w-full text-center py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm transition-all duration-300 transform active:scale-95 hover:shadow-lg hover:shadow-amber-500/20"
                >
                  Book This Vehicle
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION SECTION */}
      <section id="reservation" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold mb-3 border border-amber-500/20 hover:scale-105 transition-transform duration-300">
            <Calculator className="w-3.5 h-3.5 animate-bounce" /> Live Dynamic Estimator
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 sm:mb-4">Interactive Reservation Engine</h2>
          <p className={`text-xs sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Customize your itinerary, extras, and calculate your total instantly.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          
          <div className={`lg:col-span-2 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border shadow-2xl ${darkMode ? 'bg-slate-900/90 border-slate-800/80' : 'bg-white border-slate-200'}`}>
            <h3 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
              <Car className="w-5 h-5 text-amber-500 shrink-0" /> 1. Select Vehicle Model
            </h3>
            <div className="grid sm:grid-cols-3 gap-3 mb-8">
              {VEHICLE_TYPES.map((v) => {
                const isSelected = selectedVehicle.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVehicle(v)}
                    className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all duration-300 transform active:scale-95 ${
                      isSelected
                        ? 'border-amber-500 bg-amber-500/10 ring-2 ring-amber-500/40'
                        : darkMode ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-bold text-xs sm:text-sm mb-1 truncate">{v.name.split('(')[0]}</div>
                    <div className="text-amber-500 font-extrabold text-base sm:text-lg">${v.rate}<span className={`text-[10px] font-normal ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>/day</span></div>
                  </button>
                );
              })}
            </div>

            <h3 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500 shrink-0" /> 2. Schedule Rental Window
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div>
                <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Pick-up Date</label>
                <input 
                  type="date" 
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className={`w-full p-3 rounded-xl border outline-none text-xs sm:text-sm ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'}`} 
                />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Return Date</label>
                <input 
                  type="date" 
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`w-full p-3 rounded-xl border outline-none text-xs sm:text-sm ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'}`} 
                />
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-amber-500 shrink-0" /> 3. Tailor VIP Add-ons
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {EXTRAS_OPTIONS.map((extra) => {
                const isSelected = selectedExtras.includes(extra.id);
                return (
                  <div
                    key={extra.id}
                    onClick={() => toggleExtra(extra.id)}
                    className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border cursor-pointer flex items-start gap-3 transition-all duration-300 ${
                      isSelected 
                        ? 'border-amber-500 bg-amber-500/10' 
                        : darkMode ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-md border mt-0.5 flex items-center justify-center shrink-0 transition-all ${
                      isSelected ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-400'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-0.5 gap-1">
                        <span className="font-bold text-xs sm:text-sm truncate">{extra.name}</span>
                        <span className="text-amber-500 font-bold text-[10px] sm:text-xs shrink-0">+${extra.pricePerDay}/d</span>
                      </div>
                      <p className={`text-[10px] sm:text-xs break-words ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{extra.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SIDEBAR SUMMARY */}
          <div className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border shadow-2xl sticky top-24 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <h3 className={`text-lg sm:text-xl font-extrabold mb-6 pb-4 border-b flex items-center justify-between ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <span>Price Breakdown</span>
              <span className="text-[10px] sm:text-xs font-bold px-2.5 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-full animate-pulse">{daysCount} Day(s)</span>
            </h3>

            <div className="space-y-3 text-xs sm:text-sm mb-6">
              <div className={`flex justify-between gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                <span className="truncate">{selectedVehicle.name.split('(')[0]} (${selectedVehicle.rate} × {daysCount}d)</span>
                <span className={`font-bold shrink-0 ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>${baseVehicleCost}</span>
              </div>

              {selectedExtras.map(id => {
                const item = EXTRAS_OPTIONS.find(e => e.id === id);
                if (!item) return null;
                return (
                  <div key={id} className={`flex justify-between text-[10px] sm:text-xs gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    <span className="truncate">{item.name} (${item.pricePerDay} × {daysCount}d)</span>
                    <span className={`font-medium shrink-0 ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>${item.pricePerDay * daysCount}</span>
                  </div>
                );
              })}

              {appliedDiscount > 0 && (
                <div className={`flex justify-between text-emerald-500 text-xs font-bold pt-2 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                  <span>Promo Discount (25%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <form onSubmit={applyPromo} className="flex gap-2 mb-6">
              <input 
                type="text" 
                placeholder="Code (VELOCITY25)" 
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className={`p-2.5 sm:p-3 rounded-xl border w-full text-xs outline-none ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'}`}
              />
              <button 
                type="submit" 
                className={`px-4 py-2.5 sm:py-3 active:scale-95 text-xs font-bold rounded-xl transition-all duration-300 shrink-0 ${
                  darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                }`}
              >
                Apply
              </button>
            </form>

            <div className={`pt-4 border-t mb-6 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className={`text-[10px] sm:text-xs mb-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Estimated Total Cost</div>
              <div className="text-3xl sm:text-4xl font-black text-amber-500">${finalTotal.toFixed(2)}</div>
            </div>

            <button 
              onClick={() => alert(`Reservation request placed for ${selectedVehicle.name}! Total: $${finalTotal.toFixed(2)}`)}
              className="w-full py-3.5 sm:py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/25 active:scale-95"
            >
              Confirm Reservation
            </button>
          </div>

        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className={`py-16 sm:py-24 px-4 sm:px-6 ${darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-slate-100/70 border-slate-200'} border-y`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-3 hover:scale-105 transition-transform duration-300">
              CLIENT EXPERIENCE
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mb-3 sm:mb-4">What Drivers Say</h2>
            <p className={`text-xs sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Read authentic reviews from executives, travelers, and automotive enthusiasts.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: "Marcus Vance",
                role: "Tech Executive",
                comment: "Renting the Porsche 911 GT3 for my weekend coastal drive was effortless. Clean vehicle, flawless airport dropoff.",
                stars: 5
              },
              {
                name: "Elena Rostova",
                role: "Event Director",
                comment: "The luxury sedan selection is pristine. The online price calculator gave us total clarity for our business event budget.",
                stars: 5
              },
              {
                name: "David Kim",
                role: "Private Investor",
                comment: "Top notch concierge service. Velocity is now my default supercar rental platform whenever I visit town.",
                stars: 5
              }
            ].map((review, i) => (
              <div 
                key={i} 
                className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border transition-all duration-300 hover:border-amber-500/40 hover:-translate-y-1 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-md'}`}
              >
                <div className="flex gap-1 text-amber-500 mb-4">
                  {[...Array(review.stars)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-500" />
                  ))}
                </div>
                <p className={`text-xs sm:text-sm mb-6 leading-relaxed italic ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>"{review.comment}"</p>
                <div>
                  <div className="font-bold text-xs sm:text-sm">{review.name}</div>
                  <div className={`text-[10px] sm:text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-3 hover:scale-105 transition-transform duration-300">
            COMMON QUESTIONS
          </span>
          <h2 className="text-2xl sm:text-4xl font-black mb-3 sm:mb-4">Frequently Asked Questions</h2>
          <p className={`text-xs sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Everything you need to know about our reservation process.</p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx}
                className={`rounded-xl sm:rounded-2xl border transition-all ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-6 text-left flex justify-between items-center gap-3 font-bold text-xs sm:text-base"
                >
                  <span className="break-words">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className={`px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm leading-relaxed border-t pt-3 sm:pt-4 break-words ${darkMode ? 'text-slate-400 border-slate-800/50' : 'text-slate-600 border-slate-100'}`}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t ${darkMode ? 'bg-slate-950 border-slate-800/80 text-slate-400' : 'bg-slate-900 text-slate-300 border-slate-800'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 mb-12 sm:mb-16">
            
            <div className="sm:col-span-2">
              <a href="#home" className="flex items-center gap-2 mb-4 sm:mb-6">
                <div className="p-2 bg-amber-500 rounded-xl text-slate-950 font-black">
                  <Car className="w-5 h-5" />
                </div>
                <span className="text-xl font-black text-white tracking-wider">VELOCITY</span>
              </a>
              <p className="text-xs sm:text-sm leading-relaxed mb-6 max-w-sm text-slate-400">
                Velocity is the luxury automotive platform designed for seamless exotic car rentals, transparent rates, and white-glove driver support.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map((social) => (
                  <span key={social} className="px-3 py-1.5 rounded-lg text-[10px] sm:text-xs bg-slate-800 text-slate-300 hover:text-amber-400 hover:bg-slate-700 cursor-pointer transition-colors">
                    {social}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm mb-3 sm:mb-4">Quick Links</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                {navLinks.map((link) => (
                  <li key={link.name}><a href={link.href} className="hover:text-amber-400 transition-colors">{link.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm mb-3 sm:mb-4">Contact Info</h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="break-words">100 Velocity Way, Beverly Hills, CA</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>+1 (800) 555-VELO</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="truncate">concierge@velocity.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm mb-3 sm:mb-4">VIP Club Newsletter</h4>
              <p className="text-[10px] sm:text-xs mb-3 text-slate-400">Subscribe for private event invites & promo codes.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to VIP Newsletter!'); }} className="space-y-2">
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Enter email" 
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-slate-800 text-white text-xs border border-slate-700 outline-none focus:border-amber-500" 
                    required 
                  />
                  <button type="submit" className="absolute right-1.5 top-1.5 p-1.5 bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>

          </div>

          <div className="pt-6 sm:pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs text-slate-400">
            <p>© 2026 VELOCITY Rentals Inc. All rights reserved.</p>
            <div className="flex gap-4 sm:gap-6">
              <span className="hover:text-amber-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-amber-400 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}