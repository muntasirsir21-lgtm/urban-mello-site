import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { ProductCard } from '../components/ui/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Zap, Star } from 'lucide-react';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80"
];

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const bestOverall = products.find(p => p.isBestOverall);
  const otherProducts = products.filter(p => !p.isBestOverall).slice(0, 4);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[85vh] flex items-center justify-center">
        {/* Background Slider */}
        <div className="absolute inset-0 z-0 bg-black">
          <AnimatePresence mode="popLayout">
            {HERO_IMAGES.map((img, index) => (
              index === currentImageIndex && (
                <motion.div
                  key={img}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1 }}
                  animate={{ opacity: 1, scale: 1.05 }}
                  exit={{ opacity: 0 }}
                  transition={{ 
                    opacity: { duration: 1.5, ease: "easeInOut" },
                    scale: { duration: 6, ease: "linear" }
                  }}
                >
                  <img 
                    src={img} 
                    alt="Hero Background" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 z-10 bg-black/60" />

        <div className="container mx-auto px-4 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-900/60 text-amber-300 text-sm font-bold mb-8 border border-amber-500/30 backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              2026 Curated Collection
            </span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tight mb-8 max-w-5xl mx-auto leading-[1.1] text-white">
              Transform Your Space Into a <span className="text-amber-500 italic relative">
                Cozy Sanctuary
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-amber-400/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-md">
              Stop settling for "just okay." Discover Pinterest-worthy home decor essentials handpicked for modern urban living. 
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#top-picks" className="group bg-amber-500 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-amber-400 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-2xl shadow-amber-500/40 ring-4 ring-amber-500/20">
                View Top 5 Picks <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-4 text-zinc-300 font-medium drop-shadow-md">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-zinc-800" alt="User" />
                  ))}
                </div>
                <span>Joined by 10k+ decorators</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 border-y border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-800/50 px-6 py-3 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-amber-500" />
              <span className="font-bold text-sm tracking-wider uppercase text-zinc-700 dark:text-zinc-300">Verified Reviews</span>
            </div>
            <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-800/50 px-6 py-3 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <Zap className="w-6 h-6 text-amber-500" />
              <span className="font-bold text-sm tracking-wider uppercase text-zinc-700 dark:text-zinc-300">Expert Curation</span>
            </div>
            <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-800/50 px-6 py-3 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <Star className="w-6 h-6 text-amber-500" />
              <span className="font-bold text-sm tracking-wider uppercase text-zinc-700 dark:text-zinc-300">Top Rated 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Products Section */}
      <section id="top-picks" className="py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">The Absolute Best of 2026</h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              We've spent 500+ hours testing home decor to find these 5 game-changers.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            </div>
          ) : (
            <div className="space-y-24">
              {bestOverall && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="max-w-5xl mx-auto"
                >
                  <div className="mb-8 flex items-center gap-4">
                    <div className="h-px flex-grow bg-amber-500/20" />
                    <span className="text-amber-600 dark:text-amber-500 font-black uppercase tracking-[0.2em] text-sm">Our #1 Recommendation</span>
                    <div className="h-px flex-grow bg-amber-500/20" />
                  </div>
                  <ProductCard product={bestOverall} />
                </motion.div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {otherProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us / Funnel Section */}
      <section className="py-32 bg-zinc-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                Why Urban Mello is the <span className="text-amber-500">Gold Standard</span> for Home Decor
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Unbiased Reviews", desc: "We don't accept sponsorships. Our reviews are based on real-world testing and thousands of verified customer data points." },
                  { title: "Small Space Focused", desc: "Every item is evaluated for its footprint. If it doesn't work in a studio apartment, it doesn't make the list." },
                  { title: "Aesthetic & Utility", desc: "We believe you shouldn't have to choose between a beautiful home and a functional one." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center shrink-0 text-amber-500 font-bold text-xl">
                      0{i+1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-500/20 blur-3xl rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop" 
                alt="Modern Interior" 
                className="rounded-[2.5rem] shadow-2xl relative z-10 border border-white/10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-amber-500 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-amber-500/40">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 relative z-10">Ready to Upgrade Your Living Experience?</h2>
            <p className="text-xl mb-12 opacity-90 relative z-10 max-w-2xl mx-auto">
              Join 5,000+ urban dwellers receiving our weekly "Cozy Sunday" digest with exclusive deals and decor tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-8 py-5 rounded-2xl bg-white text-zinc-900 w-full sm:w-96 focus:outline-none focus:ring-4 focus:ring-amber-300 font-medium"
              />
              <button className="bg-zinc-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-zinc-800 transition-all shadow-xl">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

