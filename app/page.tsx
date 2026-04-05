'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  Bike, 
  ShoppingBag, 
  Utensils,
  ChevronDown,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import Image from 'next/image';

const MCD_YELLOW = '#FFBC0A';
const MCD_RED = '#D82828';

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-10 bg-black/50" />
        
        {/* Video/Image Placeholder */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/burger-premium/1920/1080?blur=2"
            alt="Cinematic Burger Assembly"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Header/Logo */}
        <div className="absolute top-8 left-8 z-20">
          <div className="w-16 h-16 bg-mcd-red rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-mcd-yellow text-4xl font-black italic">M</span>
          </div>
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-8xl font-black tracking-tighter mb-6 text-shadow-premium"
          >
            HUNGRY? <br />
            <span className="text-mcd-yellow">WE’RE ALWAYS READY.</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 text-lg md:text-xl font-medium mb-10 text-gray-200"
          >
            <span className="flex items-center gap-2"><MapPin size={20} className="text-mcd-yellow" /> 123 Main Street, Bangkok</span>
            <span className="hidden md:block text-mcd-yellow">•</span>
            <span className="flex items-center gap-2"><Clock size={20} className="text-mcd-yellow" /> Open Daily 6AM–12AM</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto bg-mcd-yellow text-black px-10 py-5 rounded-full font-black text-lg hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-xl flex items-center justify-center gap-2">
              <Bike size={24} /> ORDER NOW
            </button>
            <button className="w-full sm:w-auto border-2 border-white text-white px-10 py-5 rounded-full font-black text-lg hover:bg-white hover:text-black transition-all transform hover:scale-105 active:scale-95">
              VIEW MENU
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white opacity-50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-mcd-yellow py-6 overflow-hidden">
        <div className="flex flex-nowrap whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-8 text-black font-black text-xl uppercase tracking-widest">
              <span className="flex items-center gap-2"><Star fill="black" size={24} /> 4.8 ON GOOGLE</span>
              <span className="text-black/30">•</span>
              <span>2,400+ REVIEWS</span>
              <span className="text-black/30">•</span>
              <span>LOVED IN BANGKOK</span>
              <span className="text-black/30">•</span>
            </div>
          ))}
        </div>
      </section>

      {/* Fan Favorites Section */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">Your Cravings, Answered.</h2>
            <div className="w-24 h-2 bg-mcd-yellow mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Big Mac",
                price: "฿120",
                desc: "Two all-beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun. The legend.",
                img: "https://picsum.photos/seed/bigmac/800/600"
              },
              {
                name: "McSpicy",
                price: "฿109",
                desc: "Fiery, crispy chicken thigh with fresh lettuce and cool mayo. Feel the heat of Bangkok.",
                img: "https://picsum.photos/seed/mcspicy/800/600"
              },
              {
                name: "World Famous Fries®",
                price: "฿59",
                desc: "Fluffy on the inside, golden and crispy on the outside. Famously perfect for a reason.",
                img: "https://picsum.photos/seed/fries/800/600"
              },
              {
                name: "McFlurry® OREO®",
                price: "฿69",
                desc: "Creamy vanilla soft serve swirled with crunchy OREO® cookie pieces. Pure bliss.",
                img: "https://picsum.photos/seed/mcflurry/800/600"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative bg-zinc-900 rounded-3xl overflow-hidden border border-white/5"
              >
                <div className="relative h-80 w-full">
                  <Image 
                    src={item.img} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="text-3xl font-black uppercase italic">{item.name}</h3>
                    <span className="text-mcd-yellow text-2xl font-black">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm max-w-xs line-clamp-2 group-hover:line-clamp-none transition-all">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Deals Section */}
      <section className="relative py-24 bg-mcd-red overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="text-[20rem] font-black whitespace-nowrap -rotate-12 select-none">
            HOT DEALS HOT DEALS HOT DEALS
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-16 italic uppercase text-center md:text-left">
            Don&apos;t Miss <br /> These Deals.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white p-10 rounded-2xl shadow-2xl transform -rotate-1"
            >
              <div className="bg-mcd-red text-white inline-block px-4 py-1 font-black text-sm mb-6 uppercase">Limited Time</div>
              <h3 className="text-4xl font-black text-black mb-2 uppercase">McValue Combo</h3>
              <p className="text-gray-600 mb-8 text-lg">Your choice of Big Mac or McSpicy, with Fries and a Coke.</p>
              <div className="flex items-baseline gap-4">
                <span className="text-gray-400 line-through text-2xl font-bold">฿260</span>
                <span className="text-mcd-red text-5xl font-black italic">฿199</span>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-black p-10 rounded-2xl shadow-2xl transform rotate-1"
            >
              <div className="bg-mcd-yellow text-black inline-block px-4 py-1 font-black text-sm mb-6 uppercase">Daily Special</div>
              <h3 className="text-4xl font-black text-white mb-2 uppercase">Happy Hour</h3>
              <p className="text-gray-400 mb-8 text-lg">The perfect afternoon pick-me-up. Daily from 2 PM – 5 PM.</p>
              <div className="text-mcd-yellow text-5xl font-black italic uppercase">50% OFF <span className="text-2xl text-white">All Drinks</span></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Order Options Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic mb-4">Get It Your Way.</h2>
            <div className="w-24 h-2 bg-mcd-red mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Bike size={48} className="text-mcd-red" />,
                title: "DELIVERY",
                desc: "Your favorites, delivered fast. Straight to your door, hot and fresh."
              },
              {
                icon: <ShoppingBag size={48} className="text-mcd-red" />,
                title: "PICK-UP",
                desc: "Order ahead on the app, grab & go. The ultimate time-saver."
              },
              {
                icon: <Utensils size={48} className="text-mcd-red" />,
                title: "DINE-IN",
                desc: "Enjoy the modern vibe. Freshly made just for you in our downtown spot."
              }
            ].map((option, idx) => (
              <div key={idx} className="text-center group">
                <div className="mb-8 flex justify-center transform transition-transform group-hover:scale-110 duration-300">
                  {option.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-widest">{option.title}</h3>
                <p className="text-gray-400 leading-relaxed max-w-xs mx-auto">{option.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="relative py-24 bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20 grayscale">
           <Image 
            src="https://picsum.photos/seed/bangkok-map/1920/1080" 
            alt="Map Background" 
            fill 
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-12 uppercase italic leading-tight">Find Us in the <br /><span className="text-mcd-yellow">Heart of Bangkok.</span></h2>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="bg-mcd-yellow p-4 rounded-xl h-fit">
                    <MapPin className="text-black" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase mb-2">Address</h4>
                    <p className="text-gray-400 text-lg">McDonald&apos;s Downtown Bangkok<br />123 Main Street, Bangkok, 10110</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-mcd-yellow p-4 rounded-xl h-fit">
                    <Clock className="text-black" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase mb-2">Opening Hours</h4>
                    <p className="text-gray-400 text-lg">Daily: 6:00 AM – 12:00 AM</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-mcd-yellow p-4 rounded-xl h-fit">
                    <Phone className="text-black" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase mb-2">Contact Us</h4>
                    <p className="text-gray-400 text-lg">02-123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[500px] bg-black rounded-3xl border-4 border-mcd-yellow overflow-hidden relative shadow-2xl">
               <Image 
                src="https://picsum.photos/seed/mcd-store/1000/1000" 
                alt="Store Front" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <p className="text-mcd-yellow font-black text-xl mb-1 flex items-center gap-2">
                  <Star fill="#FFBC0A" size={20} /> 4.8 Rating
                </p>
                <p className="text-white text-sm">Join 2,400+ happy customers today!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 bg-black text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-mcd-red/20 via-transparent to-transparent opacity-50" />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter mb-8"
          >
            THE WAIT <br /> IS OVER.
          </motion.h2>
          <p className="text-2xl md:text-3xl font-bold text-gray-400 mb-12 uppercase tracking-widest">Order Now and skip the wait.</p>
          
          <button className="bg-mcd-yellow text-black px-12 py-6 rounded-full font-black text-2xl hover:bg-white transition-all transform hover:scale-110 active:scale-95 shadow-[0_0_50px_rgba(255,188,10,0.3)] flex items-center justify-center gap-4 mx-auto">
            🍔 ORDER DELIVERY OR PICK-UP
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-mcd-red rounded-full flex items-center justify-center">
              <span className="text-mcd-yellow text-2xl font-black italic">M</span>
            </div>
            <p className="text-gray-500 text-sm">© 2026 McDonald&apos;s Downtown Bangkok. All Rights Reserved.</p>
          </div>
          
          <div className="flex gap-8 text-gray-400 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-mcd-yellow transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-mcd-yellow transition-colors">Terms & Conditions</a>
          </div>

          <div className="flex gap-6">
            <Instagram className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
            <Twitter className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </main>
  );
}
