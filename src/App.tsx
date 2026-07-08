/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  ChevronLeft,
  Star, 
  X, 
  Menu, 
  Check, 
  Send, 
  Calendar, 
  Users, 
  Utensils, 
  Info,
  Award,
  Heart,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  CalendarCheck,
  CreditCard,
  Car
} from 'lucide-react';
import { MENU_ITEMS, TESTIMONIALS, GALLERY_ITEMS, MenuItem } from './data';

export default function App() {
  // Navigation & Interactive states
  const [activeMenuTab, setActiveMenuTab] = useState<'all' | 'swahili' | 'asian' | 'continental' | 'kids-vegan'>('all');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<number | null>(null);
  const [showFullMenuModal, setShowFullMenuModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Testimonial rotation state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Reservation Form State
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: '2026-07-09',
    time: '19:00',
    cuisine: 'Swahili Cuisine',
    specialRequests: ''
  });

  // Handle scroll detection for glass navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filtered menu items
  const filteredMenuItems = activeMenuTab === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeMenuTab);

  // Rotate testimonials automatically every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone) return;
    setBookingSubmitted(true);
    // Auto reset submission state after 8 seconds
    setTimeout(() => {
      setBookingSubmitted(false);
      setBookingForm({
        name: '',
        phone: '',
        guests: '2',
        date: '2026-07-09',
        time: '19:00',
        cuisine: 'Swahili Cuisine',
        specialRequests: ''
      });
    }, 8000);
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Additional Special Menu Items for the "Request Full Menu" modal
  const extraMenuItems = [
    { name: 'Mutton Pilau Special', price: 550, desc: 'Fragrant Swahili spiced rice with rich slow-cooked goat meat.' },
    { name: 'Swahili Kaimati (Sweet Dumplings)', price: 150, desc: 'Crispy sweet dumplings coated with hard sugar syrup, infused with cardamom.' },
    { name: 'Paneer Butter Masala', price: 600, desc: 'Paneer cheese in a rich tomato curry with fresh cream and ginger.' },
    { name: 'Chicken Tikka Skewers', price: 500, desc: 'Tender spiced chicken pieces grilled on skewers over tandoor charcoal.' },
    { name: 'Nakuru CBD Beef Burger Double', price: 750, desc: 'Double juicy beef patty, extra cheddar cheese, house relish, and caramelized onions.' },
    { name: 'Continental Grilled Red Snapper', price: 900, desc: 'Seared fish fillet with garlic butter herb sauce and steamed seasonal vegetables.' },
    { name: 'Swahili Cardamom Spiced Tea', price: 120, desc: 'Traditional Kenyan black tea brewed with fresh ginger and crushed cardamom pods.' },
    { name: 'Fresh Mango & Passion Juice', price: 180, desc: 'Cold pressed Nakuru farm-fresh mangoes blended with zesty coastal passion fruit.' }
  ];

  return (
    <div id="root-container" className="min-h-screen bg-[#FDFBF7] font-sans text-gray-800 antialiased selection:bg-[#c29b53] selection:text-white">
      
      {/* ================= HEADER & NAVIGATION ================= */}
      <header 
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#5c131a]/95 backdrop-blur-md py-3 shadow-lg border-b border-[#c29b53]/20' 
            : 'bg-gradient-to-b from-black/60 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Crest */}
          <a href="#home" id="nav-logo" className="flex items-center space-x-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c29b53] bg-[#7d1c24] text-xl font-bold font-serif text-[#D4AF37] shadow-inner transition-transform group-hover:scale-110">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                Majid's
              </span>
              <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-medium">
                RESTAURANT &bull; NAKURU
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
            <a href="#home" className="text-white hover:text-[#D4AF37] transition-colors">Home</a>
            <a href="#about" className="text-white hover:text-[#D4AF37] transition-colors">About</a>
            <a href="#menu" className="text-white hover:text-[#D4AF37] transition-colors">Menu</a>
            <a href="#gallery" className="text-white hover:text-[#D4AF37] transition-colors">Gallery</a>
            <a href="#location" className="text-white hover:text-[#D4AF37] transition-colors">Hours & Location</a>
            <a href="#contact" className="text-white hover:text-[#D4AF37] transition-colors">Contact</a>
          </nav>

          {/* Desktop Call To Reserve Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:+254722999801" 
              id="header-call-btn"
              className="flex items-center space-x-2 rounded-full border border-[#c29b53] bg-[#7d1c24]/20 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] hover:bg-[#c29b53] hover:text-white transition-all duration-300"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>+254 722 999 801</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="mobile-menu-toggle"
            className="rounded-full p-2 text-white hover:bg-[#7d1c24]/50 focus:outline-none md:hidden"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6 text-[#D4AF37]" /> : <Menu className="h-6 w-6 text-[#D4AF37]" />}
          </button>
        </div>
      </header>

      {/* Mobile Glassmorphic Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-40 bg-[#5c131a] border-b border-[#c29b53]/30 px-6 py-8 shadow-2xl md:hidden"
          >
            <div className="flex flex-col space-y-6 text-center text-lg font-medium font-serif">
              <a 
                href="#home" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors"
              >
                Home
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors"
              >
                About Our Cuisine
              </a>
              <a 
                href="#menu" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors"
              >
                Our Specialties Menu
              </a>
              <a 
                href="#gallery" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors"
              >
                Food & Interior Gallery
              </a>
              <a 
                href="#location" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors"
              >
                Hours & Location
              </a>
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-[#D4AF37] transition-colors"
              >
                Get In Touch
              </a>
              <div className="pt-4 border-t border-[#c29b53]/20 flex flex-col items-center">
                <a 
                  href="tel:+254722999801"
                  className="flex items-center space-x-2 rounded-full bg-gradient-to-r from-[#c29b53] to-[#e6c17a] text-neutral-950 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call to Reserve</span>
                </a>
                <span className="mt-2 text-xs text-stone-300">Inder Singh Building, Nakuru</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ================= HERO SECTION ================= */}
      <section 
        id="home" 
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-stone-950"
      >
        {/* Ambient background food/dining room image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600" 
            alt="Majid's Restaurant Cozy Interior" 
            className="h-full w-full object-cover object-center opacity-40 scale-105 animate-[pulse_12s_infinite_ease-in-out]" 
          />
          {/* Rich gradients to ensure readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/80 to-neutral-950/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#5c131a]/30 via-transparent to-black/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
          {/* Small gold award-like tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center space-x-2 rounded-full border border-[#c29b53]/40 bg-[#7d1c24]/40 px-4 py-1.5 backdrop-blur-sm"
          >
            <Award className="h-4 w-4 text-[#D4AF37]" />
            <span className="text-xs font-medium uppercase tracking-widest text-[#e6c17a]">
              Premier Swahili, Asian & Continental Dining
            </span>
          </motion.div>

          {/* Restaurant Title */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="font-serif text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            <span className="block text-white font-serif italic text-3xl sm:text-4xl lg:text-5xl font-light text-[#D4AF37] mb-1">Welcome to</span>
            <span className="block bg-gradient-to-b from-white via-stone-100 to-stone-300 bg-clip-text text-transparent filter drop-shadow">
              Majid's Restaurant
            </span>
          </motion.h1>

          {/* Restaurant Tagline */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-stone-200 sm:text-xl lg:text-2xl font-light italic"
          >
            "A warm environment, exceptional cuisine"
          </motion.p>

          {/* Quick Cuisine Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-[#e6c17a] font-medium backdrop-blur-sm">
              &bull; Coastal Swahili
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-[#e6c17a] font-medium backdrop-blur-sm">
              &bull; Authentic Asian
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-[#e6c17a] font-medium backdrop-blur-sm">
              &bull; Continental Delights
            </span>
          </motion.div>

          {/* Interactive CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
          >
            <a 
              href="tel:+254722999801"
              id="hero-call-to-reserve"
              className="group flex items-center justify-center space-x-3 rounded-full bg-gradient-to-r from-[#7d1c24] to-[#a61c28] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-xl hover:shadow-[#7d1c24]/30 hover:scale-[1.03] active:scale-95 transition-all duration-300 border border-[#c29b53]/40"
            >
              <Phone className="h-4 w-4 animate-bounce" />
              <span>Call to Reserve</span>
            </a>
            <a 
              href="#menu"
              id="hero-explore-menu"
              className="flex items-center justify-center space-x-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm hover:bg-white hover:text-neutral-900 transition-all duration-300"
            >
              <Utensils className="h-4 w-4" />
              <span>Explore Specialties</span>
            </a>
          </motion.div>
        </div>

        {/* Decorative bottom wave or angle */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#FDFBF7] to-transparent z-10" />
      </section>


      {/* ================= ABOUT SECTION ================= */}
      <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            
            {/* Story Content Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
              id="about-story"
            >
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#7d1c24]">
                  Our Story & Heritage
                </span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4c1115] sm:text-5xl">
                  A Symphony of Swahili, Asian & Continental Flavours
                </h2>
                <div className="h-1 w-20 bg-[#c29b53] mt-4" />
              </div>

              {/* Rich statement from the prompt */}
              <p className="font-serif text-xl sm:text-2xl font-normal leading-relaxed text-stone-700 italic border-l-4 border-[#c29b53] pl-4">
                "We are a dynamic restaurant in Nakuru CBD dealing with a wide range of cuisines — Swahili, Asian and Continental — served in a warm environment with excellent, prompt service."
              </p>

              <div className="space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                <p>
                  At Majid's Restaurant, we believe that food brings people together. Nestled in the heart of Nakuru's vibrant Central Business District, our culinary experts blend authentic local Swahili heritage with rich aromatic Indian spices and exquisite Continental techniques.
                </p>
                <p>
                  Whether you are dropping in for a swift professional business lunch, gathering with family for an all-you-can-eat feast, or enjoying a slow, romantic evening with exceptional food, our warm, friendly hosts ensure prompt hospitality that makes you feel right at home.
                </p>
              </div>

              {/* Bullet points of cuisine distinction */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
                {[
                  { title: 'Coastal Swahili Magic', desc: 'Samosas, Biryanis and coconut curries cooked using traditional coastal methods.' },
                  { title: 'Rich Tandoor & Curries', desc: 'Butter chickens, tikka masalas and slow-cooked Kashmiri rogan josh.' },
                  { title: 'Continental Grills', desc: 'Premium hand-pressed burgers, prime beef steaks and fresh fish fillets.' },
                  { title: 'Prompt Friendly Service', desc: 'Professional staff committed to serving hot, flavorful dishes with a warm smile.' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 bg-[#FAF5EC] p-3 rounded-xl border border-stone-100">
                    <div className="mt-1 rounded-full bg-emerald-100 p-0.5 text-emerald-800">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-stone-900">{item.title}</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Overlapping Images Column */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[350px] sm:h-[480px] w-full"
              id="about-images"
            >
              {/* Back Main Image: Interior dining space with warm lights */}
              <div className="absolute top-0 right-0 h-[80%] w-[80%] overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" 
                  alt="Majid's culinary plating station" 
                  className="h-full w-full object-cover" 
                />
              </div>

              {/* Front Overlapping Image: Close up of delicious Biryani */}
              <div className="absolute bottom-0 left-0 h-[60%] w-[60%] overflow-hidden rounded-2xl border-4 border-white shadow-2xl transition-transform hover:scale-105 duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600" 
                  alt="Authentic Swahili Chicken Biryani" 
                  className="h-full w-full object-cover" 
                />
                <div className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold text-neutral-900 uppercase tracking-widest shadow">
                  Best Seller
                </div>
              </div>

              {/* Small accent credential badge */}
              <div className="absolute bottom-8 right-8 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#7d1c24] text-center text-white border-2 border-[#D4AF37] shadow-lg animate-[spin_20s_infinite_linear]">
                <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">Nakuru's</span>
                <span className="font-serif text-lg font-bold">Finest</span>
                <span className="text-[9px] uppercase tracking-wider">CBD</span>
              </div>
            </motion.div>

          </div>

          {/* Good to Know & Guest Amenities Subsection */}
          <div className="mt-16 pt-12 border-t border-stone-200/60" id="good-to-know">
            <div className="text-center lg:text-left mb-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#7d1c24] block mb-1">
                Essential Dining Info
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#4c1115]">
                Good to Know
              </h3>
              <div className="h-0.5 w-12 bg-[#c29b53] mt-2 mx-auto lg:mx-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                {
                  icon: <ShoppingBag className="h-5 w-5 text-[#c29b53]" />,
                  title: "Service Options",
                  desc: "Dine-in, Takeaway, Delivery available"
                },
                {
                  icon: <Sparkles className="h-5 w-5 text-[#c29b53]" />,
                  title: "Dietary Options",
                  desc: "Halal food, Vegan & Vegetarian options"
                },
                {
                  icon: <CalendarCheck className="h-5 w-5 text-[#c29b53]" />,
                  title: "Reservations",
                  desc: "Accepts reservations — dinner recommended"
                },
                {
                  icon: <CreditCard className="h-5 w-5 text-[#c29b53]" />,
                  title: "Payments",
                  desc: "Cash, M-Pesa, Credit/Debit cards"
                },
                {
                  icon: <Car className="h-5 w-5 text-[#c29b53]" />,
                  title: "Parking Info",
                  desc: "Free & paid street parking available nearby"
                }
              ].map((amenity, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start space-x-3 bg-[#FAF5EC] p-4 rounded-2xl border border-[#c29b53]/10 hover:border-[#c29b53]/40 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex-shrink-0 mt-0.5 rounded-xl bg-[#7d1c24]/5 p-2 border border-[#c29b53]/20">
                    {amenity.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#4c1115] uppercase tracking-wide">
                      {amenity.title}
                    </h4>
                    <p className="text-[11px] text-stone-600 mt-1 font-sans leading-relaxed">
                      {amenity.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* ================= MENU HIGHLIGHTS SECTION ================= */}
      <section id="menu" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF5EC] border-y border-[#c29b53]/10">
        <div className="mx-auto max-w-7xl">
          
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7d1c24]">
              Explore Our Cuisine
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4c1115] sm:text-5xl">
              Our Culinary Masterpieces
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light">
              Crafted from family recipes using handpicked spices and cooked in a warm environment. Browse our Swahili favorites, rich Asian curries, and Continental classics.
            </p>
            <div className="h-1 w-20 bg-[#c29b53] mx-auto" />
          </div>

          {/* Dynamic Tab Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12" id="menu-tabs">
            {[
              { id: 'all', label: 'All Dishes' },
              { id: 'swahili', label: 'Coastal Swahili' },
              { id: 'asian', label: 'Aromatic Asian' },
              { id: 'continental', label: 'Continental' },
              { id: 'kids-vegan', label: 'Kids & Vegan' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveMenuTab(tab.id as any)}
                className={`rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                  activeMenuTab === tab.id 
                    ? 'bg-[#7d1c24] text-white shadow-md shadow-[#7d1c24]/20 border border-[#7d1c24]' 
                    : 'bg-white hover:bg-[#FAF5EC] text-stone-700 hover:text-stone-900 border border-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Featured Dishes Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3" id="menu-grid">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {/* Image & Tag */}
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-115" 
                    />
                    {/* Dark gradient edge for picture contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                    
                    {/* Golden tags */}
                    {item.tag && (
                      <span className="absolute top-4 left-4 rounded-full bg-[#7d1c24] px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider shadow">
                        {item.tag}
                      </span>
                    )}

                    {/* Price tag over image */}
                    <div className="absolute bottom-4 right-4 rounded-xl bg-neutral-900/90 backdrop-blur-sm px-3 py-1.5 text-[#D4AF37] font-semibold text-sm border border-[#c29b53]/40">
                      {item.currency} {item.price.toLocaleString()}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#4c1115] group-hover:text-[#7d1c24] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 italic uppercase tracking-wider mt-1 font-mono">
                        {item.category === 'swahili' ? 'Swahili Tradition' : 
                         item.category === 'asian' ? 'Aromatic Asian Fusion' : 
                         item.category === 'continental' ? 'Continental Classic' : 'Kids & Vegan selection'}
                      </p>
                      <p className="text-gray-600 text-sm mt-3 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#c29b53]">
                      <span>{item.isSpecial ? '★ House Specialty' : '★ Premium Choice'}</span>
                      <a href="#contact" className="hover:underline flex items-center space-x-1 hover:text-[#7d1c24] transition-colors">
                        <span>Order Now</span>
                        <ChevronRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* ================= ALL-YOU-CAN-EAT SPOTLIGHT ================= */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 overflow-hidden rounded-3xl border border-[#c29b53]/30 bg-gradient-to-r from-[#5c131a] to-[#4c1115] text-white shadow-xl"
            id="all-you-can-eat"
          >
            <div className="grid grid-cols-1 items-center gap-0 lg:grid-cols-12">
              
              {/* Spotlight info text */}
              <div className="p-8 sm:p-12 lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 rounded-full bg-[#FAF5EC]/10 px-4 py-1 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase border border-[#c29b53]/20">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>Sunday Buffet Extravaganza</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                  Our Legendary Swahili & Continental Buffet
                </h3>
                <p className="text-stone-200 text-sm sm:text-base leading-relaxed font-light">
                  Feast without limits with our popular all-you-can-eat option! Savor a rich, curated array of spicy aromatic Pilau, golden-crusted Samosas, tender Continental beef steaks, roasted garden veggies, fresh Swahili desserts, and coastal spiced chai.
                </p>
                
                {/* Specific features */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs pt-2">
                  <div className="flex items-center space-x-2">
                    <div className="rounded-full bg-emerald-500/20 p-1 text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-stone-200">Kid-Friendly Station Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="rounded-full bg-emerald-500/20 p-1 text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-stone-200">Rich Vegan & Veg selection</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="rounded-full bg-emerald-500/20 p-1 text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-stone-200">Unlimited Soft Drinks & Juices</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="rounded-full bg-emerald-500/20 p-1 text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-stone-200">Live Grills & Carving Station</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Pricing Deals</span>
                    <span className="text-2xl font-bold">Ksh 1,500 <span className="text-xs font-light text-stone-300">/ Adult</span></span>
                    <span className="block text-[11px] text-stone-300">Kids under 10 dine at half-price</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <a 
                      href="tel:+254722999801"
                      className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#e6c17a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-900 shadow hover:brightness-110 active:scale-95 transition-all text-center"
                    >
                      Reserve Table Now
                    </a>
                    <a 
                      href="https://wa.me/254722633020?text=Hi%20Majid's%2C%20I'd%20like%20to%20order%20food"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2 rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#25D366]/20 hover:brightness-110 active:scale-95 transition-all text-center"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.039 2.871 1.185 3.07.145.198 2.035 3.11 4.93 4.358.688.297 1.224.474 1.643.607.693.22 1.324.19 1.823.11.556-.08 1.758-.718 2.008-1.41.25-.693.25-1.287.175-1.41-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      <span>Order via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Spotlight decorative image */}
              <div className="relative h-64 lg:h-full min-h-[300px] lg:col-span-5 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=800" 
                  alt="Swahili & Indian Buffet Spread at Majid's" 
                  className="h-full w-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#5c131a] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-neutral-950/80 backdrop-blur-sm p-4 text-center border border-white/10">
                  <span className="font-serif text-lg font-bold text-[#D4AF37]">Next Buffet Date</span>
                  <span className="block text-xs text-white">This Sunday from 12:00 PM - 5:00 PM</span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Full menu note & request CTA */}
          <div className="mt-16 text-center space-y-4" id="full-menu-request">
            <div className="inline-flex items-center space-x-2 text-stone-600">
              <Info className="h-4 w-4 text-[#c29b53]" />
              <span className="text-sm font-medium italic">Full menu is available on request. Dishes can be customized to suit dietary requirements.</span>
            </div>
            <div>
              <button
                onClick={() => setShowFullMenuModal(true)}
                className="inline-flex items-center space-x-2 rounded-full border border-[#7d1c24] bg-white px-8 py-3 text-xs font-semibold uppercase tracking-wider text-[#7d1c24] hover:bg-[#7d1c24] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
              >
                <span>View Full Special Menu</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>


      {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="relative py-24 bg-gradient-to-b from-[#5c131a] to-[#3a0b10] text-white overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 h-96 w-96 rounded-full bg-[#7d1c24]/20 blur-3xl" />
        <div className="absolute top-1/2 right-10 -translate-y-1/2 h-96 w-96 rounded-full bg-[#c29b53]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          
          <div className="space-y-2 mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Guest Experiences
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              Love From Nakuru CBD
            </h2>
            <div className="h-0.5 w-16 bg-[#D4AF37] mx-auto mt-4" />
          </div>

          {/* Testimonial slider */}
          <div className="relative min-h-[250px] flex items-center justify-center px-8" id="testimonials-carousel">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* 5 stars */}
                <div className="flex justify-center space-x-1">
                  {[...Array(TESTIMONIALS[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                {/* Testimonial text */}
                <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl font-light italic leading-relaxed text-stone-100 max-w-2xl mx-auto">
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </blockquote>

                {/* Author detail */}
                <div className="space-y-1">
                  <cite className="block text-base font-semibold text-[#D4AF37] not-italic">
                    {TESTIMONIALS[activeTestimonial].author}
                  </cite>
                  <span className="block text-xs uppercase tracking-widest text-stone-300">
                    {TESTIMONIALS[activeTestimonial].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/5 p-2 text-stone-300 hover:bg-white hover:text-stone-900 transition-colors focus:outline-none"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/5 p-2 text-stone-300 hover:bg-white hover:text-stone-900 transition-colors focus:outline-none"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Small dot navigation indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button 
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  activeTestimonial === index ? 'bg-[#D4AF37] w-6' : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>
      </section>


      {/* ================= GALLERY SECTION ================= */}
      <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl">
          
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7d1c24]">
              Visual Showcase
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4c1115] sm:text-5xl">
              Dine-In Restaurant Gallery
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light">
              Take a visual journey through our kitchen and dining hall. Real meals served with authentic warm coastal and continental atmospheres.
            </p>
            <div className="h-1 w-20 bg-[#c29b53] mx-auto" />
          </div>

          {/* Gallery Images Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" id="gallery-grid">
            {GALLERY_ITEMS.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedGalleryImg(index)}
                className="group relative h-72 overflow-hidden rounded-2xl bg-stone-100 shadow-md cursor-pointer border border-stone-200/50"
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold mt-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-200 mt-2 font-light">
                    {item.description}
                  </p>
                </div>

                {/* Soft Static Title Badge on Mobile (always visible in top left corner if not hovered) */}
                <div className="absolute top-4 left-4 rounded-full bg-neutral-950/70 backdrop-blur-sm px-3 py-1 text-[10px] text-white tracking-wide border border-white/10 group-hover:hidden transition-all">
                  {item.category}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* ================= HOURS & LOCATION SECTION ================= */}
      <section id="location" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF5EC] border-t border-[#c29b53]/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
            
            {/* Info and Hours Column */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-between space-y-8"
              id="location-info"
            >
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#7d1c24]">
                  Where to Find Us
                </span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4c1115] sm:text-5xl">
                  Visit Us in Nakuru CBD
                </h2>
                <div className="h-1 w-20 bg-[#c29b53] mt-4" />
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-3">
                  Conveniently situated in Nakuru's vibrant Central Business District. Drop in at any time of day to enjoy fresh food, clean dining tables, warm drinks, and friendly coastal hospitality.
                </p>
              </div>

              {/* Hours Card */}
              <div className="rounded-2xl bg-[#7d1c24] text-white p-6 sm:p-8 shadow-lg border border-[#c29b53]/40 space-y-6">
                <div className="flex items-center space-x-3 border-b border-[#c29b53]/20 pb-4">
                  <Clock className="h-6 w-6 text-[#D4AF37]" />
                  <div>
                    <h3 className="font-serif text-lg font-bold">Opening Hours</h3>
                    <p className="text-xs text-stone-200">Open 7 days a week, including holidays</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm font-medium">
                  <div>
                    <span className="block text-stone-300 text-xs">Monday to Sunday</span>
                    <span className="text-lg font-bold">7:00 AM – 10:00 PM</span>
                  </div>
                  <div>
                    <span className="block text-stone-300 text-xs">Peak Dining Hours</span>
                    <span className="text-[#D4AF37]">12:30 PM &bull; 7:30 PM</span>
                  </div>
                </div>

                <div className="rounded-xl bg-black/20 p-4 text-xs text-stone-200 leading-relaxed border border-white/5">
                  <strong>Prompt Service Guarantee:</strong> All walk-in lunches are prepared within 15-20 minutes of ordering to cater to your busy CBD work schedule!
                </div>
              </div>

              {/* Address details */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3.5">
                  <div className="rounded-xl bg-[#FAF5EC] border border-[#c29b53]/30 p-2 text-[#7d1c24]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#4c1115] uppercase tracking-wide">Physical Address</h4>
                    <p className="text-stone-700 text-sm mt-1 font-serif">
                      Inder Singh Building, Inder Singh Road,<br />
                      off Kenyatta Avenue, Nakuru CBD, Kenya.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="rounded-xl bg-[#FAF5EC] border border-[#c29b53]/30 p-2 text-[#7d1c24]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#4c1115] uppercase tracking-wide">Reservations Hotline</h4>
                    <p className="text-stone-700 text-sm mt-1">
                      <a href="tel:+254722999801" className="hover:underline text-[#7d1c24] font-semibold">
                        +254 722 999 801
                      </a>
                      <span className="block text-xs text-gray-500 font-light mt-0.5">Call or WhatsApp for home deliveries or corporate bookings</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Embedded Live Google Map with Custom Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden border border-[#c29b53]/40 shadow-2xl h-[400px] lg:h-auto min-h-[400px] flex"
              id="google-maps-embed"
            >
              {/* Responsive Google Map Iframe focused on Kenyatta Ave / Inder Singh Road, Nakuru */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7610660721245!2d36.066495574044955!3d-0.28351543542289665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829be49dfeb84af%3A0xc3fa1853612f0e5b!2sKenyatta%20Ave%2C%20Nakuru!5e0!3m2!1sen!2ske!4v1720445022831!5m2!1sen!2ske" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '100%' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Majid's Restaurant Google Maps Location"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 rounded-xl bg-neutral-900/90 backdrop-blur-sm px-4 py-2 border border-[#c29b53]/30 shadow text-xs text-[#D4AF37] font-semibold">
                <span>📍 Nakuru CBD, Kenya</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ================= INTERACTIVE BOOKING & INQUIRY FORM ================= */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            
            {/* Left Column: Direct Contact Info cards */}
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex flex-col justify-between space-y-8"
              id="contact-details"
            >
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#7d1c24]">
                  Get In Touch
                </span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4c1115] sm:text-5xl">
                  Connect & Reserve With Us
                </h2>
                <div className="h-1 w-20 bg-[#c29b53] mt-4" />
                <p className="text-gray-600 text-sm leading-relaxed pt-3">
                  Have a special corporate lunch request? Want to inquire about our upcoming Sunday buffet theme? Or would you like to place a large takeaway delivery? Send us a message or reach out using any channels below.
                </p>
              </div>

              {/* Direct channels */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                
                {/* Phone Card */}
                <a 
                  href="tel:+254722999801" 
                  className="group rounded-2xl bg-white border border-stone-200 p-5 shadow-sm hover:shadow-md hover:border-[#c29b53]/60 transition-all flex items-center space-x-4"
                >
                  <div className="rounded-xl bg-[#7d1c24]/10 p-3 text-[#7d1c24] group-hover:bg-[#7d1c24] group-hover:text-white transition-colors duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">Call or WhatsApp</span>
                    <span className="block text-sm font-bold text-stone-900">+254 722 999 801</span>
                    <span className="block text-xs text-stone-500 font-light mt-0.5">Prompt response guaranteed</span>
                  </div>
                </a>

                {/* Email Card */}
                <a 
                  href="mailto:marconakuru@gmail.com" 
                  className="group rounded-2xl bg-white border border-stone-200 p-5 shadow-sm hover:shadow-md hover:border-[#c29b53]/60 transition-all flex items-center space-x-4"
                >
                  <div className="rounded-xl bg-[#7d1c24]/10 p-3 text-[#7d1c24] group-hover:bg-[#7d1c24] group-hover:text-white transition-colors duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">Email Correspondence</span>
                    <span className="block text-sm font-bold text-stone-900">marconakuru@gmail.com</span>
                    <span className="block text-xs text-stone-500 font-light mt-0.5">Events and corporate quotations</span>
                  </div>
                </a>

                {/* Social Card */}
                <div className="rounded-2xl bg-[#FAF5EC] border border-stone-200 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">Follow Majid's Online</span>
                    <span className="block text-sm font-serif font-semibold text-[#4c1115]">Share your dining photos</span>
                  </div>
                  <div className="flex space-x-2">
                    <a 
                      href="https://instagram.com/majid.restaurant" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="rounded-xl bg-white border border-stone-300 p-2.5 text-[#7d1c24] hover:bg-[#7d1c24] hover:text-white transition-all shadow-sm"
                      aria-label="Instagram Link"
                    >
                      <Instagram className="h-4.5 w-4.5" />
                    </a>
                    <a 
                      href="https://facebook.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="rounded-xl bg-white border border-stone-300 p-2.5 text-[#7d1c24] hover:bg-[#7d1c24] hover:text-white transition-all shadow-sm"
                      aria-label="Facebook Link"
                    >
                      <Facebook className="h-4.5 w-4.5" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Trust Badge */}
              <div className="rounded-2xl border border-dashed border-[#c29b53]/40 p-4 bg-[#FAF5EC]/50 text-xs text-stone-600 flex items-center space-x-3">
                <Heart className="h-5 w-5 text-[#7d1c24] shrink-0" />
                <span>We respect your local heritage. Swahili, Halal Asian and select Continental dishes prepared in clean, modern environments.</span>
              </div>
            </motion.div>

            {/* Right Column: Premium Booking/Inquiry Form */}
            <motion.div 
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
              id="booking-form"
            >
              <div className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-10 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#7d1c24] via-[#c29b53] to-[#7d1c24]" />
                
                <h3 className="font-serif text-2xl font-bold text-[#4c1115]">
                  Instant Reservation & Inquiry Form
                </h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-1 font-light">
                  Plan your next Swahili or Continental feast. All inquiries are replied to within 15 minutes!
                </p>

                {bookingSubmitted ? (
                  /* Success State Animation */
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="my-12 p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                      <Check className="h-8 w-8" />
                    </div>
                    <h4 className="font-serif text-xl font-bold text-emerald-900">Inquiry Sent Successfully!</h4>
                    <p className="text-gray-700 text-sm leading-relaxed max-w-md mx-auto">
                      Thank you, <strong className="text-emerald-950 font-semibold">{bookingForm.name}</strong>. Your special booking request for <strong className="font-semibold">{bookingForm.guests} guests</strong> on <strong className="font-semibold">{bookingForm.date}</strong> has been transmitted.
                    </p>
                    <p className="text-xs text-stone-500 italic">
                      A team member will reach out to you directly at <strong className="font-semibold">{bookingForm.phone}</strong> within 15 minutes to confirm table availability.
                    </p>
                    <button 
                      onClick={() => setBookingSubmitted(false)}
                      className="mt-4 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white px-6 py-2 text-xs font-semibold uppercase tracking-wider"
                    >
                      Make Another Request
                    </button>
                  </motion.div>
                ) : (
                  /* Live Form */
                  <form onSubmit={handleBookingSubmit} className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      
                      {/* Name input */}
                      <div className="space-y-1">
                        <label htmlFor="form-name" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Your Full Name *</label>
                        <input 
                          type="text" 
                          id="form-name"
                          required
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                          placeholder="e.g., Christine Ratimo"
                          className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-[#7d1c24] focus:outline-none focus:ring-1 focus:ring-[#7d1c24] transition-all bg-stone-50"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1">
                        <label htmlFor="form-phone" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Phone Number *</label>
                        <input 
                          type="tel" 
                          id="form-phone"
                          required
                          value={bookingForm.phone}
                          onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                          placeholder="e.g., +254 722 999 801"
                          className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-[#7d1c24] focus:outline-none focus:ring-1 focus:ring-[#7d1c24] transition-all bg-stone-50"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      
                      {/* Guest Count */}
                      <div className="space-y-1">
                        <label htmlFor="form-guests" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Number of Guests</label>
                        <div className="relative">
                          <select 
                            id="form-guests"
                            value={bookingForm.guests}
                            onChange={(e) => setBookingForm({...bookingForm, guests: e.target.value})}
                            className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-800 focus:border-[#7d1c24] focus:outline-none focus:ring-1 focus:ring-[#7d1c24] transition-all bg-stone-50 appearance-none"
                          >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5 Guests</option>
                            <option value="6">6 Guests</option>
                            <option value="7">7 to 10 Guests</option>
                            <option value="10+">More than 10</option>
                          </select>
                          <Users className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
                        </div>
                      </div>

                      {/* Booking Date */}
                      <div className="space-y-1">
                        <label htmlFor="form-date" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Preferred Date</label>
                        <div className="relative">
                          <input 
                            type="date" 
                            id="form-date"
                            value={bookingForm.date}
                            onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                            className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-800 focus:border-[#7d1c24] focus:outline-none focus:ring-1 focus:ring-[#7d1c24] transition-all bg-stone-50"
                          />
                        </div>
                      </div>

                      {/* Preferred Time */}
                      <div className="space-y-1">
                        <label htmlFor="form-time" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Preferred Time</label>
                        <div className="relative">
                          <input 
                            type="time" 
                            id="form-time"
                            value={bookingForm.time}
                            onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                            className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-800 focus:border-[#7d1c24] focus:outline-none focus:ring-1 focus:ring-[#7d1c24] transition-all bg-stone-50"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Preferred Cuisine style */}
                    <div className="space-y-1">
                      <label htmlFor="form-cuisine" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Main Cuisine Interest</label>
                      <div className="flex flex-wrap gap-2 pt-1" id="form-cuisine-interests">
                        {['Swahili Cuisine', 'Asian Spiced Curry', 'Continental Steaks/Burgers', 'Sunday Buffet Special'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setBookingForm({...bookingForm, cuisine: c})}
                            className={`rounded-full px-4 py-2 text-xs font-medium border transition-all ${
                              bookingForm.cuisine === c 
                                ? 'bg-[#7d1c24]/10 text-[#7d1c24] border-[#7d1c24] font-semibold' 
                                : 'bg-stone-50 text-stone-600 border-stone-300 hover:bg-stone-100'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Special requirements */}
                    <div className="space-y-1">
                      <label htmlFor="form-requests" className="text-xs font-semibold uppercase tracking-wider text-stone-700">Special Notes & Dietary Requests</label>
                      <textarea 
                        id="form-requests"
                        rows={3}
                        value={bookingForm.specialRequests}
                        onChange={(e) => setBookingForm({...bookingForm, specialRequests: e.target.value})}
                        placeholder="e.g., Need vegan gluten-free curries, wheelchair access, high chair for kids, or celebrating a birthday..."
                        className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-[#7d1c24] focus:outline-none focus:ring-1 focus:ring-[#7d1c24] transition-all bg-stone-50 resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      id="submit-reservation-btn"
                      className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#7d1c24] to-[#a61c28] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-md hover:brightness-110 active:scale-98 transition-all cursor-pointer"
                    >
                      <Send className="h-4.5 w-4.5" />
                      <span>Transmit Reservation Request</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ================= FOOTER ================= */}
      <footer id="main-footer" className="bg-[#4c1115] text-white py-16 border-t-2 border-[#c29b53]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Column 1: Monogram & Philosophy */}
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center space-x-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#7d1c24] text-xl font-bold font-serif text-[#D4AF37] shadow">
                  M
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-bold tracking-wide">Majid's Restaurant</h4>
                  <p className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Nakuru's Favorite Dine-In Destination</p>
                </div>
              </div>
              <p className="text-stone-300 text-sm leading-relaxed max-w-md">
                Serving the Nakuru CBD community with a premier blend of coastal Swahili pilau and biryani, traditional clay-oven Asian curries, and classical Continental steaks. Your absolute satisfaction is our daily motivation.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-4">
              <h5 className="font-serif text-lg font-semibold text-[#D4AF37] tracking-wider uppercase text-xs">Navigation</h5>
              <ul className="space-y-2 text-sm text-stone-300 font-medium">
                <li><a href="#home" className="hover:text-white hover:underline transition-colors">Back to Top</a></li>
                <li><a href="#about" className="hover:text-white hover:underline transition-colors">Our Cuisine Story</a></li>
                <li><a href="#menu" className="hover:text-white hover:underline transition-colors">Specialties Menu</a></li>
                <li><a href="#gallery" className="hover:text-white hover:underline transition-colors">Diner Photo Gallery</a></li>
                <li><a href="#location" className="hover:text-white hover:underline transition-colors">Location & Hours</a></li>
              </ul>
            </div>

            {/* Column 3: Contact summary */}
            <div className="space-y-4">
              <h5 className="font-serif text-lg font-semibold text-[#D4AF37] tracking-wider uppercase text-xs">Direct Support</h5>
              <div className="space-y-3 text-sm text-stone-300">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span>+254 722 999 801</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span className="break-all">marconakuru@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span>Inder Singh Road, Nakuru</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright and licensing */}
          <div className="mt-12 pt-8 border-t border-[#c29b53]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 space-y-4 sm:space-y-0">
            <p>&copy; 2026 Majid's Restaurant. All Rights Reserved. Located at Inder Singh Building, Nakuru CBD.</p>
            <div className="flex space-x-4">
              <span>Swahili, Asian & Continental Gastronomy</span>
              <span>&bull;</span>
              <a href="#about" className="hover:underline text-[#D4AF37]">Prompt, Warm Hospitality</a>
            </div>
          </div>
        </div>
      </footer>


      {/* ================= MODAL: FULL MENU INTERACTIVE MODAL ================= */}
      <AnimatePresence>
        {showFullMenuModal && (
          <motion.div 
            id="full-menu-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white border border-[#c29b53] p-6 sm:p-8 shadow-2xl"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowFullMenuModal(false)}
                className="absolute top-4 right-4 rounded-full bg-stone-100 p-2 text-stone-500 hover:bg-[#7d1c24] hover:text-white transition-colors"
                aria-label="Close Modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-6">
                <div className="border-b border-stone-100 pb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#7d1c24]">Nakuru CBD Specialties</span>
                  <h3 className="font-serif text-3xl font-bold text-[#4c1115] mt-1">Majid's Full Special Menu</h3>
                  <p className="text-gray-500 text-xs sm:text-sm italic font-light">Freshly cooked on order. Served hot and spiced to your liking.</p>
                </div>

                {/* Categories within modal */}
                <div className="space-y-6">
                  
                  {/* Swahili Additionals */}
                  <div>
                    <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#7d1c24] border-b border-stone-200 pb-1 mb-3">Swahili & Coastal Additions</h4>
                    <div className="space-y-4">
                      {extraMenuItems.slice(0, 2).map((extra, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                          <div className="pr-4">
                            <span className="block text-sm font-semibold text-stone-900">{extra.name}</span>
                            <span className="block text-xs text-stone-500 font-light mt-0.5">{extra.desc}</span>
                          </div>
                          <span className="text-sm font-bold text-[#c29b53] shrink-0">Ksh {extra.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Asian Additionals */}
                  <div>
                    <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#7d1c24] border-b border-stone-200 pb-1 mb-3">Tandoor & Asian Curry Additions</h4>
                    <div className="space-y-4">
                      {extraMenuItems.slice(2, 4).map((extra, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                          <div className="pr-4">
                            <span className="block text-sm font-semibold text-stone-900">{extra.name}</span>
                            <span className="block text-xs text-stone-500 font-light mt-0.5">{extra.desc}</span>
                          </div>
                          <span className="text-sm font-bold text-[#c29b53] shrink-0">Ksh {extra.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Continental Additionals */}
                  <div>
                    <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#7d1c24] border-b border-stone-200 pb-1 mb-3">Continental Grills & Pastas</h4>
                    <div className="space-y-4">
                      {extraMenuItems.slice(4, 6).map((extra, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                          <div className="pr-4">
                            <span className="block text-sm font-semibold text-stone-900">{extra.name}</span>
                            <span className="block text-xs text-stone-500 font-light mt-0.5">{extra.desc}</span>
                          </div>
                          <span className="text-sm font-bold text-[#c29b53] shrink-0">Ksh {extra.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Teas & Juices */}
                  <div>
                    <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#7d1c24] border-b border-stone-200 pb-1 mb-3">Spiced Teas & Farm Fresh Beverages</h4>
                    <div className="space-y-4">
                      {extraMenuItems.slice(6, 8).map((extra, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                          <div className="pr-4">
                            <span className="block text-sm font-semibold text-stone-900">{extra.name}</span>
                            <span className="block text-xs text-stone-500 font-light mt-0.5">{extra.desc}</span>
                          </div>
                          <span className="text-sm font-bold text-[#c29b53] shrink-0">Ksh {extra.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                <div className="pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <span className="text-stone-500 italic">Deliveries available directly to offices in Nakuru CBD.</span>
                  <a 
                    href="tel:+254722999801"
                    className="rounded-full bg-[#7d1c24] text-white px-6 py-3 font-semibold uppercase tracking-wider hover:bg-[#5c131a] transition-colors"
                  >
                    Place Delivery Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ================= LIGHTBOX MODAL: GALLERY EXPANSION ================= */}
      <AnimatePresence>
        {selectedGalleryImg !== null && (
          <motion.div 
            id="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            onClick={() => setSelectedGalleryImg(null)}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedGalleryImg(null)}
              className="absolute top-6 right-6 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-all focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Carousel navigation */}
            <div className="relative w-full max-w-4xl flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setSelectedGalleryImg((prev) => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                className="rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors focus:outline-none"
                aria-label="Previous Image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Central Lightbox Card */}
              <div className="mx-4 max-w-full text-center space-y-4">
                <div className="max-h-[60vh] overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                  <img 
                    src={GALLERY_ITEMS[selectedGalleryImg].image} 
                    alt={GALLERY_ITEMS[selectedGalleryImg].title} 
                    className="max-h-[60vh] object-contain mx-auto"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    {GALLERY_ITEMS[selectedGalleryImg].category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {GALLERY_ITEMS[selectedGalleryImg].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto font-light">
                    {GALLERY_ITEMS[selectedGalleryImg].description}
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedGalleryImg((prev) => (prev! + 1) % GALLERY_ITEMS.length)}
                className="rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors focus:outline-none"
                aria-label="Next Image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Quick mini-scroller gallery list underneath */}
            <div className="flex space-x-2 mt-8 overflow-x-auto max-w-lg px-4 py-2 shrink-0" onClick={(e) => e.stopPropagation()}>
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedGalleryImg(idx)}
                  className={`h-12 w-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    selectedGalleryImg === idx ? 'border-[#D4AF37] scale-105 shadow-md' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FLOATING WHATSAPP BUTTON ================= */}
      <div 
        id="floating-whatsapp"
        className="fixed bottom-6 right-6 z-40 group flex items-center"
      >
        {/* Tooltip on Hover (Desktop only) */}
        <span className="hidden md:block absolute right-16 scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 origin-right bg-neutral-900/90 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl whitespace-nowrap border border-white/10">
          Chat with us
        </span>

        {/* Pulse glow background ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none scale-105" />

        {/* Floating Circle Button */}
        <a 
          href="https://wa.me/254722633020?text=Hi%20Majid's%2C%20I'd%20like%20to%20make%20a%20reservation"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all duration-300 border border-emerald-400"
          aria-label="Chat with Majid's on WhatsApp"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.039 2.871 1.185 3.07.145.198 2.035 3.11 4.93 4.358.688.297 1.224.474 1.643.607.693.22 1.324.19 1.823.11.556-.08 1.758-.718 2.008-1.41.25-.693.25-1.287.175-1.41-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>

    </div>
  );
}
