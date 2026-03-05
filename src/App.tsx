/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Twitter,
  ArrowRight,
  Trophy,
  Flame,
  Target
} from 'lucide-react';

// --- Types ---
interface Program {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

interface PricePlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

// --- Data ---
const PROGRAMS: Program[] = [
  {
    id: '1',
    title: 'Hypertrophy Studio',
    description: 'Precision resistance training utilizing elite-tier apparatus to sculpt and strengthen the human form.',
    icon: <Dumbbell className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Metabolic Architecture',
    description: 'Scientifically calibrated cardiovascular protocols designed to optimize endurance and metabolic efficiency.',
    icon: <Flame className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Elite Mentorship',
    description: 'Bespoke one-on-one guidance from master practitioners, focusing on your unique physiological blueprint.',
    icon: <Target className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Collective Synergy',
    description: 'High-energy group dynamics that leverage community motivation for superior performance outcomes.',
    icon: <Users className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1518611012118-29617b0ccd0a?auto=format&fit=crop&q=80&w=800'
  }
];

const TRAINERS: Trainer[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Master of Strength',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400',
    specialty: 'Physiology & Nutrition'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Performance Architect',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80&w=400',
    specialty: 'Functional Biomechanics'
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'Elite Conditioning Lead',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400',
    specialty: 'Neuromuscular Efficiency'
  }
];


const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Biyon Binoy',
    role: 'Local Guide',
    content: "I've been working out at this gym for a few months now, and I've honestly had such a great experience. The atmosphere is super motivating.",
    rating: 5
  },
  {
    id: '2',
    name: 'LEKSHMI J S',
    role: 'Member',
    content: "Very good place... Friendly atmosphere... Especially trainer... Very supportive and encouraging... Wide range of cardio and gym machineries.",
    rating: 5
  },
  {
    id: '3',
    name: 'Jay',
    role: 'Local Guide',
    content: "The overall atmosphere at GOALS GYM is both motivating and welcoming. State-of-the-art equipment and positive energy.",
    rating: 5
  },
  {
    id: '4',
    name: 'Rahul K.',
    role: 'Member',
    content: "Best gym in Kollam. The trainers are very professional and the equipment is top-notch. Highly recommended for serious fitness enthusiasts.",
    rating: 5
  },
  {
    id: '5',
    name: 'Sreejith S.',
    role: 'Local Guide',
    content: "Excellent facility with a great vibe. The personal training sessions are worth every penny. Clean and well-maintained.",
    rating: 5
  },
  {
    id: '6',
    name: 'Meera Nair',
    role: 'Member',
    content: "I love the group classes here. The energy is amazing and the instructors are very helpful. GOALS GYM is the place to be!",
    rating: 5
  },
  {
    id: '7',
    name: 'Arun V.',
    role: 'Local Guide',
    content: "The best place to transform yourself. Professional trainers and high-quality equipment. Very motivating environment.",
    rating: 5
  },
  {
    id: '8',
    name: 'Deepa R.',
    role: 'Member',
    content: "Clean, safe, and very professional. The staff is friendly and the atmosphere is perfect for a focused workout.",
    rating: 5
  }
];

const PRICING: PricePlan[] = [
  {
    id: '1',
    name: 'Essential',
    price: '₹1,500',
    period: 'month',
    features: ['Full Gym Access', 'Luxury Locker Suites', 'Precision Equipment', 'Digital Concierge']
  },
  {
    id: '2',
    name: 'Performance',
    price: '₹3,500',
    period: 'month',
    features: ['All Essential Features', 'Collective Synergy Classes', 'Bimonthly Mentorship', 'Metabolic Architecture Plan'],
    recommended: true
  },
  {
    id: '3',
    name: 'Prestige',
    price: '₹7,500',
    period: 'month',
    features: ['All Performance Features', 'Unlimited Elite Mentorship', 'Private Recovery Suite', 'Global Guest Access', 'Priority Concierge']
  }
];


const TIMETABLE = [
  { time: '06:00 AM', mon: 'Weight Lifting', tue: 'HIIT', wed: 'Yoga', thu: 'Weight Lifting', fri: 'HIIT', sat: 'Zumba' },
  { time: '08:00 AM', mon: 'Yoga', tue: 'Weight Lifting', wed: 'HIIT', thu: 'Yoga', fri: 'Weight Lifting', sat: 'HIIT' },
  { time: '04:00 PM', mon: 'HIIT', tue: 'Yoga', wed: 'Weight Lifting', thu: 'HIIT', fri: 'Yoga', sat: 'Weight Lifting' },
  { time: '06:00 PM', mon: 'Weight Lifting', tue: 'HIIT', wed: 'Zumba', thu: 'Weight Lifting', fri: 'HIIT', sat: 'Yoga' },
  { time: '08:00 PM', mon: 'Zumba', tue: 'Weight Lifting', wed: 'HIIT', thu: 'Zumba', fri: 'Weight Lifting', sat: 'HIIT' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#programs' },
    { name: 'Mentors', href: '#trainers' },
    { name: 'Investment', href: '#pricing' },
    { name: 'Performance Lab', href: '#lab' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'bg-black/80 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-10'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-4 group">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center group-hover:bg-lime-400 transition-all duration-700 transform group-hover:rotate-[360deg]">
            <Trophy className="text-black w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-display uppercase leading-none tracking-tighter">Goals</span>
            <span className="text-[10px] uppercase tracking-[0.6em] text-zinc-500 font-black">Gym</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-16">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-lime-400 transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-lime-400 transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
          <button className="btn-premium">Inquire</button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-50 p-8 md:hidden flex flex-col"
          >
            <div className="flex justify-between items-center mb-20">
              <div className="flex flex-col">
                <span className="text-xl font-display uppercase leading-none tracking-tighter">Goals</span>
                <span className="text-[8px] uppercase tracking-[0.4em] text-zinc-500 font-black">Gym</span>
              </div>
              <button 
                className="text-white p-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="text-5xl heading-display text-zinc-800 hover:text-lime-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            
            <div className="mt-auto">
              <button className="btn-premium w-full py-6 text-sm">Apply for Membership</button>
              <div className="mt-8 flex justify-center gap-8">
                <a href="#" className="text-zinc-600"><Instagram size={20} /></a>
                <a href="#" className="text-zinc-600"><Facebook size={20} /></a>
                <a href="#" className="text-zinc-600"><Twitter size={20} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Gym" 
          className="w-full h-full object-cover opacity-20 scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
      </div>

      <div className="relative z-10 w-full max-w-[95vw] md:max-w-[90vw] mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-lime-400 text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] md:tracking-[0.8em] mb-8 md:mb-12">
            GOALS GYM • The Pinnacle of Human Performance
          </span>
          <h1 className="heading-display text-6xl sm:text-8xl md:text-[15vw] lg:text-[20vw] mb-8 md:mb-12 text-white leading-[0.9]">
            Evolve <br />
            <span className="text-lime-400">Beyond.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mt-8 md:mt-12">
            <p className="text-zinc-500 text-sm md:text-base max-w-xs md:max-w-sm text-center md:text-left leading-relaxed font-light">
              A sanctuary for those who demand excellence. Experience bespoke training in an environment designed for the global elite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto">
              <button className="btn-premium group w-full sm:w-auto">
                Begin Journey <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-outline w-full sm:w-auto">
                Explore Gym
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Side Text */}
      <div className="absolute left-10 bottom-10 hidden lg:block">
        <div className="flex items-center gap-6 -rotate-90 origin-left">
          <span className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-800 whitespace-nowrap">Kollam • Kerala • India</span>
          <div className="w-20 h-px bg-zinc-900" />
        </div>
      </div>

      {/* Marquee Hook */}
      <div className="absolute bottom-0 left-0 right-0 marquee-container bg-lime-400 text-black border-none">
        <div className="marquee-content">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-[10px] font-black uppercase tracking-[0.5em] whitespace-nowrap">
              • UNCOMPROMISING EXCELLENCE • BESPOKE PERFORMANCE • ELITE MENTORSHIP • SCIENTIFIC PRECISION
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};


const Stats = () => {
  const stats = [
    { label: 'Elite Members', value: '500+' },
    { label: 'Master Mentors', value: '15+' },
    { label: 'Precision Tech', value: '40+' },
    { label: 'Peak Performance', value: '120+' },
  ];

  return (
    <section className="py-16 md:py-24 border-y border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-3xl sm:text-4xl md:text-6xl font-light heading-serif text-white mb-2 md:mb-4 group-hover:text-lime-400 transition-colors duration-500">{stat.value}</div>
              <div className="text-zinc-600 uppercase tracking-[0.2em] md:tracking-[0.3em] text-[8px] md:text-[10px] font-black">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const Programs = () => {
  return (
    <section id="programs" className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-32 gap-8 md:gap-12">
          <div className="max-w-2xl">
            <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-4 md:mb-6 block">Our Philosophy</span>
            <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl lg:text-[10rem]">Curated <br /><span className="text-white">Disciplines.</span></h2>
          </div>
          <p className="text-muted max-w-sm text-base md:text-lg leading-relaxed">
            We don't believe in generic routines. Every program is a curated experience designed to unlock your unique physiological potential through scientific precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {/* Bento Grid Layout */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="md:col-span-8 group relative h-[400px] md:h-[600px] overflow-hidden rounded-[2rem] md:rounded-[3rem] luxury-card"
          >
            <img 
              src={PROGRAMS[0].image} 
              alt={PROGRAMS[0].title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="text-lime-400 heading-display text-xl md:text-2xl mb-2 md:mb-4">01</div>
              <h3 className="heading-display text-4xl md:text-6xl mb-4 md:mb-6 text-white">{PROGRAMS[0].title}</h3>
              <p className="text-zinc-400 text-sm md:text-lg font-light max-w-md opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-8 group-hover:translate-y-0 hidden md:block">
                {PROGRAMS[0].description}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 group relative h-[400px] md:h-[600px] overflow-hidden rounded-[2rem] md:rounded-[3rem] luxury-card"
          >
            <img 
              src={PROGRAMS[1].image} 
              alt={PROGRAMS[1].title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="text-lime-400 heading-display text-xl md:text-2xl mb-2 md:mb-4">02</div>
              <h3 className="heading-display text-3xl md:text-4xl mb-4 md:mb-6 text-white">{PROGRAMS[1].title}</h3>
              <p className="text-zinc-400 text-xs md:text-sm font-light opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-8 group-hover:translate-y-0 hidden md:block">
                {PROGRAMS[1].description}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 group relative h-[600px] overflow-hidden rounded-[3rem] luxury-card"
          >
            <img 
              src={PROGRAMS[2].image} 
              alt={PROGRAMS[2].title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-12">
              <div className="text-lime-400 heading-display text-2xl mb-4">03</div>
              <h3 className="heading-display text-4xl mb-6 text-white">{PROGRAMS[2].title}</h3>
              <p className="text-zinc-400 text-sm font-light opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-8 group-hover:translate-y-0">
                {PROGRAMS[2].description}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-8 group relative h-[600px] overflow-hidden rounded-[3rem] luxury-card"
          >
            <img 
              src={PROGRAMS[3].image} 
              alt={PROGRAMS[3].title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-16">
              <div className="text-lime-400 heading-display text-2xl mb-4">04</div>
              <h3 className="heading-display text-6xl mb-6 text-white">{PROGRAMS[3].title}</h3>
              <p className="text-zinc-400 text-lg font-light max-w-md opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-8 group-hover:translate-y-0">
                {PROGRAMS[3].description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};



const Transformations = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeTab, setActiveTab] = useState(0);
  
  const transformations = [
    {
      name: 'Rahul S.',
      duration: '6 Months',
      loss: '15kg Fat Loss',
      before: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800',
      after: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Anjali K.',
      duration: '4 Months',
      loss: 'Muscle Gain',
      before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800',
      after: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - container.left) / container.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section className="py-20 md:py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center">
          <div>
            <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Proven Results</span>
            <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl mb-8 md:mb-12">The Art of <br /><span className="text-white">Transformation.</span></h2>
            <p className="text-muted text-base md:text-lg mb-10 md:mb-12 max-w-lg">
              Witness the physical manifestation of dedication. Our members achieve elite results through scientific programming and unwavering support.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {transformations.map((t, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-500 border ${activeTab === idx ? 'bg-white text-black border-white' : 'bg-transparent border-white/10 text-zinc-500 hover:border-white/30'}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg md:text-xl font-black uppercase tracking-tight">{t.name}</span>
                    <span className="text-[8px] uppercase tracking-widest opacity-60 font-black">{t.duration}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div 
            className="relative aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden cursor-ew-resize select-none group luxury-card"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* After Image */}
            <div className="absolute inset-0">
              <img 
                src={transformations[activeTab].after} 
                alt="After" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 bg-lime-400 text-black px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest">After</div>
            </div>

            {/* Before Image (Clipped) */}
            <div 
              className="absolute inset-0 overflow-hidden border-r-2 border-lime-400"
              style={{ width: `${sliderPos}%` }}
            >
              <img 
                src={transformations[activeTab].before} 
                alt="Before" 
                className="absolute inset-0 w-[200%] h-full object-cover grayscale"
                style={{ width: `${100 / (sliderPos / 100)}%` }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 bg-white text-black px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest">Before</div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-lime-400 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-lime-400 rounded-full flex items-center justify-center shadow-2xl">
                <div className="flex gap-1">
                  <div className="w-0.5 h-2.5 md:w-1 md:h-3 bg-black rounded-full" />
                  <div className="w-0.5 h-2.5 md:w-1 md:h-3 bg-black rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PerformanceLab = () => {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState<number>(1.2);
  const [results, setResults] = useState<{ bmi: number; bmr: number; tdee: number; category: string } | null>(null);

  const calculateMetrics = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    
    if (w > 0 && h > 0 && a > 0) {
      // BMI
      const bmiVal = w / ((h/100) * (h/100));
      
      // BMR (Mifflin-St Jeor Equation)
      let bmrVal = (10 * w) + (6.25 * h) - (5 * a);
      bmrVal = gender === 'male' ? bmrVal + 5 : bmrVal - 161;
      
      // TDEE
      const tdeeVal = bmrVal * activity;

      let cat = '';
      if (bmiVal < 18.5) cat = 'Underweight';
      else if (bmiVal < 25) cat = 'Optimal';
      else if (bmiVal < 30) cat = 'Overweight';
      else cat = 'Obese';

      setResults({ bmi: bmiVal, bmr: bmrVal, tdee: tdeeVal, category: cat });
    }
  };

  return (
    <section id="lab" className="py-20 md:py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(163,230,53,0.05),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div>
            <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Performance Lab</span>
            <h2 className="heading-display text-5xl sm:text-7xl md:text-9xl mb-8 md:mb-12">Scientific <br /><span className="text-white">Analysis.</span></h2>
            <p className="text-muted text-base md:text-lg mb-10 md:mb-16 max-w-md">
              Unlock your physiological blueprint. Our advanced metrics provide the foundation for your bespoke performance architecture.
            </p>
            
            <div className="grid grid-cols-2 gap-4 md:gap-8">
              <div className="glass-panel p-6 md:p-8 rounded-2xl md:rounded-3xl">
                <div className="text-lime-400 heading-display text-3xl md:text-4xl mb-2">01</div>
                <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white">Metabolic Tracking</div>
              </div>
              <div className="glass-panel p-6 md:p-8 rounded-2xl md:rounded-3xl">
                <div className="text-lime-400 heading-display text-3xl md:text-4xl mb-2">02</div>
                <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white">Biometric Data</div>
              </div>
            </div>
          </div>

          <div className="luxury-card p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-lime-400/20 blur-[80px] rounded-full hidden md:block" />
            
            <div className="space-y-8 md:space-y-10">
              <div className="grid grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-xl md:text-2xl" 
                    placeholder="70" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-xl md:text-2xl" 
                    placeholder="175" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Age</label>
                  <input 
                    type="number" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-xl md:text-2xl" 
                    placeholder="25" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Gender</label>
                  <div className="flex gap-3 md:gap-4 pt-2">
                    <button 
                      onClick={() => setGender('male')}
                      className={`flex-1 py-2 md:py-3 rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all ${gender === 'male' ? 'bg-white text-black' : 'bg-white/5 text-zinc-500'}`}
                    >Male</button>
                    <button 
                      onClick={() => setGender('female')}
                      className={`flex-1 py-2 md:py-3 rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all ${gender === 'female' ? 'bg-white text-black' : 'bg-white/5 text-zinc-500'}`}
                    >Female</button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Activity Level</label>
                <select 
                  value={activity}
                  onChange={(e) => setActivity(parseFloat(e.target.value))}
                  className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light appearance-none text-lg md:text-xl"
                >
                  <option value={1.2} className="bg-zinc-900">Sedentary (Office job)</option>
                  <option value={1.375} className="bg-zinc-900">Lightly Active (1-3 days/week)</option>
                  <option value={1.55} className="bg-zinc-900">Moderately Active (3-5 days/week)</option>
                  <option value={1.725} className="bg-zinc-900">Very Active (6-7 days/week)</option>
                </select>
              </div>

              <button 
                onClick={calculateMetrics}
                className="btn-premium w-full mt-4"
              >
                Analyze Performance
              </button>
            </div>

            <AnimatePresence>
              {results && (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-12 md:mt-16 pt-12 md:pt-16 border-t border-white/5"
                >
                  <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
                    <div>
                      <div className="text-2xl md:text-4xl heading-display text-lime-400 mb-1 md:mb-2">{results.bmi.toFixed(1)}</div>
                      <div className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500">BMI Index</div>
                    </div>
                    <div>
                      <div className="text-2xl md:text-4xl heading-display text-white mb-1 md:mb-2">{Math.round(results.bmr)}</div>
                      <div className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500">BMR (kcal)</div>
                    </div>
                    <div>
                      <div className="text-2xl md:text-4xl heading-display text-white mb-1 md:mb-2">{Math.round(results.tdee)}</div>
                      <div className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500">TDEE (kcal)</div>
                    </div>
                  </div>
                  <div className="mt-8 md:mt-10 text-center">
                    <span className="px-6 md:px-8 py-2 rounded-full border border-lime-400/30 text-lime-400 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em]">
                      Status: {results.category}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};



const Trainers = () => {
  return (
    <section id="trainers" className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 md:gap-32 items-start">
          <div className="lg:w-1/3 lg:sticky lg:top-40">
            <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Master Mentors</span>
            <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl mb-8 md:mb-12">The Elite <br /><span className="text-white">Collective.</span></h2>
            <p className="text-muted text-base md:text-lg mb-8 md:mb-12">
              Our mentors are not just trainers; they are architects of human potential, selected for their uncompromising dedication to the science of performance.
            </p>
            <button className="btn-outline w-full sm:w-auto">View All Mentors</button>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full">
            {TRAINERS.map((trainer, idx) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem] luxury-card"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 md:p-12">
                  <div className="flex justify-between items-start mb-4 md:mb-6">
                    <div>
                      <h3 className="heading-display text-3xl md:text-4xl text-white mb-1 md:mb-2">{trainer.name}</h3>
                      <p className="text-lime-400 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em]">{trainer.role}</p>
                    </div>
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all duration-500">
                      <ArrowRight size={18} md:size={20} />
                    </div>
                  </div>
                  <div className="pt-6 md:pt-8 border-t border-white/5">
                    <div className="text-[7px] md:text-[8px] text-zinc-600 uppercase font-black tracking-[0.3em] mb-2">Expertise</div>
                    <div className="text-xs md:text-sm text-zinc-400 font-light">{trainer.specialty}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PerformanceDashboard = () => {
  return (
    <section className="py-20 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-10 bg-lime-400/20 blur-[100px] rounded-full hidden md:block" />
              <div className="relative glass-panel rounded-[2rem] md:rounded-[3rem] p-8 md:p-10 border-white/10 shadow-2xl">
                <div className="flex items-center justify-between mb-8 md:mb-12">
                  <div className="heading-display text-xl md:text-2xl text-white">Performance Metrics</div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-500" />
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-yellow-500" />
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500" />
                  </div>
                </div>
                
                <div className="space-y-8 md:space-y-10">
                  {[
                    { label: 'Metabolic Efficiency', val: 94, color: 'bg-lime-400' },
                    { label: 'Neuromuscular Drive', val: 88, color: 'bg-white' },
                    { label: 'Recovery Index', val: 76, color: 'bg-zinc-800' }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-3 md:space-y-4">
                      <div className="flex justify-between text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em]">
                        <span className="text-zinc-500">{stat.label}</span>
                        <span className="text-white">{stat.val}%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.val}%` }}
                          transition={{ duration: 1.5, delay: i * 0.2 }}
                          className={`h-full ${stat.color}`} 
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 md:mt-16 grid grid-cols-2 gap-4 md:gap-8">
                  <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-2">Peak Power</div>
                    <div className="text-2xl md:text-3xl heading-display text-white">1,240W</div>
                  </div>
                  <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-2">VO2 Max</div>
                    <div className="text-2xl md:text-3xl heading-display text-lime-400">62.4</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Digital Ecosystem</span>
            <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-8 md:mb-12">Data-Led <br /><span className="text-white">Evolution.</span></h2>
            <p className="text-muted text-base md:text-lg mb-8 md:mb-12">
              Every member receives access to our proprietary Performance OS. Track every heartbeat, every lift, and every recovery cycle with surgical precision.
            </p>
            <ul className="space-y-4 md:space-y-6 mb-10 md:mb-12">
              {['Real-time biometric synchronization', 'AI-driven load optimization', 'Predictive recovery modeling'].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-xs md:text-sm text-zinc-400 font-light">
                  <div className="w-1.5 h-1.5 bg-lime-400 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-premium w-full sm:w-auto">Explore OS</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const MembershipApplication = () => {
  return (
    <section className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 md:mb-8 block">Limited Availability</span>
        <h2 className="heading-display text-5xl sm:text-7xl md:text-9xl mb-8 md:mb-12">Join the <br /><span className="text-white">Elite.</span></h2>
        <p className="text-muted text-lg md:text-xl mb-12 md:mb-20 max-w-2xl mx-auto">
          Membership at GOALS GYM is by application only. We seek individuals committed to the uncompromising pursuit of excellence.
        </p>
        
        <div className="luxury-card p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] text-left">
          <form className="space-y-8 md:space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-lg md:text-xl" placeholder="Alexander Thorne" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Primary Objective</label>
                <select className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light appearance-none text-lg md:text-xl">
                  <option className="bg-zinc-900">Peak Performance</option>
                  <option className="bg-zinc-900">Longevity & Health</option>
                  <option className="bg-zinc-900">Aesthetic Mastery</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Why GOALS GYM?</label>
              <textarea className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors h-24 md:h-32 font-light resize-none text-lg md:text-xl" placeholder="Describe your commitment to excellence..."></textarea>
            </div>

            <button className="btn-premium w-full py-6 md:py-8 text-base md:text-lg">Submit Application</button>
            <p className="text-center text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] text-zinc-700">
              Our concierge will review your application within 48 hours.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};




const TimetableSection = () => {
  return (
    <section id="schedule" className="py-20 md:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-4 block">The Schedule</span>
          <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl">Curated <br /><span className="text-white">Sessions.</span></h2>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-lime-400/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="overflow-x-auto rounded-[2rem] md:rounded-[3rem] border border-white/5 luxury-card relative z-10 scrollbar-hide">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Time</th>
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Mon</th>
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Tue</th>
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Wed</th>
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Thu</th>
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Fri</th>
                  <th className="p-6 md:p-10 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 border-b border-white/5">Sat</th>
                </tr>
              </thead>
              <tbody>
                {TIMETABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 md:p-10 font-black text-lime-400 border-b border-white/5 heading-display text-lg md:text-xl">{row.time}</td>
                    <td className="p-6 md:p-10 text-xs md:text-sm border-b border-white/5 text-zinc-400 font-light">{row.mon}</td>
                    <td className="p-6 md:p-10 text-xs md:text-sm border-b border-white/5 text-zinc-400 font-light">{row.tue}</td>
                    <td className="p-6 md:p-10 text-xs md:text-sm border-b border-white/5 text-zinc-400 font-light">{row.wed}</td>
                    <td className="p-6 md:p-10 text-xs md:text-sm border-b border-white/5 text-zinc-400 font-light">{row.thu}</td>
                    <td className="p-6 md:p-10 text-xs md:text-sm border-b border-white/5 text-zinc-400 font-light">{row.fri}</td>
                    <td className="p-6 md:p-10 text-xs md:text-sm border-b border-white/5 text-zinc-400 font-light">{row.sat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 md:hidden text-zinc-600 text-[8px] font-black uppercase tracking-widest">
            <ArrowRight size={12} className="animate-pulse" />
            Swipe to view full schedule
          </div>
        </div>
      </div>
    </section>
  );
};


const Pricing = () => {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-4 block">The Investment</span>
          <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl">Membership <br /><span className="text-white">Tiers.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {PRICING.map((plan) => (
            <motion.div
              key={plan.id}
              whileHover={{ y: -10 }}
              className={`relative p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] luxury-card ${plan.recommended ? 'bg-white/5 border-lime-400/30' : ''}`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-lime-400 text-black px-6 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                  Most Exclusive
                </div>
              )}
              <h3 className="heading-display text-2xl md:text-3xl mb-4 text-white uppercase tracking-tight">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-8 md:mb-10">
                <span className="text-4xl md:text-5xl font-black heading-display text-lime-400">{plan.price}</span>
                <span className="text-zinc-600 text-[8px] md:text-[10px] uppercase tracking-widest font-black">/ {plan.period}</span>
              </div>
              <ul className="space-y-4 md:space-y-6 mb-10 md:mb-12">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-xs md:text-sm text-zinc-400 font-light">
                    <div className="w-1 h-1 bg-lime-400 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-5 rounded-full font-black uppercase tracking-widest text-[10px] transition-all duration-500 ${plan.recommended ? 'bg-lime-400 text-black hover:bg-white' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}`}>
                Acquire Membership
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const Testimonials = () => {
  return (
    <section className="py-20 md:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-4 block">The Experience</span>
          <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl">Voices of <br /><span className="text-white">Excellence.</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] luxury-card relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4 md:mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-2 h-2 md:w-2.5 md:h-2.5 fill-lime-400 text-lime-400" />
                  ))}
                </div>
                <p className="text-sm md:text-base text-zinc-300 mb-6 md:mb-8 leading-relaxed italic font-light tracking-tight">"{t.content}"</p>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-black text-lime-400 heading-display text-base md:text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-black text-white tracking-tight uppercase text-[10px] md:text-xs">{t.name}</div>
                  <div className="text-[7px] md:text-[8px] text-zinc-600 uppercase tracking-[0.2em] font-black">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32">
          <div>
            <span className="text-lime-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Concierge</span>
            <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl mb-8 md:mb-12">Begin Your <br /><span className="text-white">Legacy.</span></h2>
            <p className="text-muted text-base md:text-lg mb-10 md:mb-16 leading-relaxed">
              The first step towards evolution is an inquiry. Our concierge team will curate a bespoke introduction to GOALS GYM.
            </p>

            <div className="space-y-8 md:space-y-12">
              <div className="flex items-start gap-6 md:gap-8">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <MapPin className="text-lime-400 w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <h4 className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Gym Location</h4>
                  <p className="text-zinc-300 font-light text-sm md:text-base">1st floor, above SBI ATM, Elampallor, Mukkada, Kundara, Kerala 691501</p>
                </div>
              </div>
              <div className="flex items-start gap-6 md:gap-8">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <Phone className="text-lime-400 w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <h4 className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Direct Line</h4>
                  <p className="text-zinc-300 font-light text-sm md:text-base">097393 40008</p>
                </div>
              </div>
              <div className="flex items-start gap-6 md:gap-8">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <Clock className="text-lime-400 w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <h4 className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Gym Hours</h4>
                  <p className="text-zinc-300 font-light text-sm md:text-base">Mon - Sat: 06:00 AM - 10:00 PM<br />Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] luxury-card">
            <form className="space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Full Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-sm md:text-base" placeholder="John Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-sm md:text-base" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Phone Number</label>
                <input type="tel" className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light text-sm md:text-base" placeholder="+91 00000 00000" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Inquiry Type</label>
                <select className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors font-light appearance-none text-sm md:text-base">
                  <option className="bg-zinc-900">Elite Membership</option>
                  <option className="bg-zinc-900">Personal Mentorship</option>
                  <option className="bg-zinc-900">Corporate Wellness</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Message</label>
                <textarea className="w-full bg-transparent border-b border-white/10 py-3 md:py-4 focus:outline-none focus:border-lime-400 transition-colors h-24 md:h-32 font-light resize-none text-sm md:text-base" placeholder="How can we assist your evolution?"></textarea>
              </div>
              <button className="btn-premium w-full py-4 md:py-5">Submit Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};


const Footer = () => {
  return (
    <footer className="bg-black pt-20 md:pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-20 mb-20 md:mb-32">
          <div className="space-y-8">
            <a href="#" className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Trophy className="text-black w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter uppercase leading-none">Goals</span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-black">Gym</span>
              </div>
            </a>
            <p className="text-muted text-sm leading-relaxed">
              Redefining the boundaries of human potential. A sanctuary for the dedicated.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-500 hover:text-lime-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-zinc-500 hover:text-lime-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-zinc-500 hover:text-lime-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8 md:mb-10">The Gym</h4>
            <ul className="space-y-4 md:space-y-6 text-sm text-zinc-500 font-light">
              <li><a href="#" className="hover:text-lime-400 transition-colors">Our Philosophy</a></li>
              <li><a href="#programs" className="hover:text-lime-400 transition-colors">Curated Programs</a></li>
              <li><a href="#trainers" className="hover:text-lime-400 transition-colors">Master Mentors</a></li>
              <li><a href="#schedule" className="hover:text-lime-400 transition-colors">The Schedule</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8 md:mb-10">Concierge</h4>
            <ul className="space-y-4 md:space-y-6 text-sm text-zinc-500 font-light">
              <li><a href="#" className="hover:text-lime-400 transition-colors">Membership Inquiry</a></li>
              <li><a href="#contact" className="hover:text-lime-400 transition-colors">Private Mentorship</a></li>
              <li><a href="#" className="hover:text-lime-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-lime-400 transition-colors">Legal Notice</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8 md:mb-10">Newsletter</h4>
            <p className="text-muted text-sm mb-6 md:mb-8">Receive curated insights on performance and longevity.</p>
            <div className="relative">
              <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-lime-400 transition-colors text-sm font-light" />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-lime-400 hover:text-white transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] text-zinc-700">
          <p>© 2024 GOALS GYM Kollam.</p>
          <p>Excellence is a habit.</p>
        </div>
      </div>
    </footer>
  );
};


export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Programs />
      <Transformations />
      <Trainers />
      <TimetableSection />
      <Pricing />
      <Testimonials />
      <PerformanceLab />
      <PerformanceDashboard />
      <MembershipApplication />
      <Contact />
      <Footer />
    </div>
  );
}
