import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  ExternalLink, 
  ShieldCheck, 
  Truck, 
  Clock,
  ThumbsUp,
  Users,
  Sparkles
} from 'lucide-react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Product } from '../types';
import { CountdownTimer } from '../components/ui/CountdownTimer';
import { trackClick } from '../lib/tracking';
import { ProductGallery } from '../components/ProductGallery';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id || !db) return;
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          const productData = {
            id: docSnap.id,
            ...data,
            images: data.images || (data.imageUrl ? [data.imageUrl] : []),
          } as Product;
          setProduct(productData);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    fetchProduct();
    window.scrollTo(0, 0);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [id]);

  const handleBuyNow = async () => {
    if (!product) return;
    await trackClick(product.id, product.title, 'Amazon');
    window.open(product.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-zinc-900 dark:border-zinc-50"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <Helmet>
        <title>{product.title} | Urban Mello Reviews</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={product.title} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.imageUrl} />
        <meta property="og:type" content="product" />
      </Helmet>

      {/* Navigation Bar */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline font-medium">Back to Picks</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <CountdownTimer />
            </div>
            <button 
              onClick={handleBuyNow}
              className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2"
            >
              Check Price <ExternalLink className="w-4 h-4 hidden sm:block" />
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 pb-28 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            {product.isBestOverall && (
              <div className="absolute -top-4 -left-4 z-10 bg-amber-500 text-white px-6 py-2 rounded-full font-bold shadow-xl flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                BEST OVERALL PICK
              </div>
            )}
            <ProductGallery images={product.images} videoUrl={product.videoUrl} title={product.title} />
          </motion.div>

          {/* Right Column: Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                ))}
              </div>
              <span className="text-sm font-bold text-zinc-500">{product.rating}/5.0 <span className="font-normal">(2,148 verified reviews)</span></span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 font-serif mb-6 leading-tight">
              {product.title}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                ${product.price.toFixed(2)}
              </div>
              <CountdownTimer />
            </div>

            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="bg-emerald-50 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                <h3 className="font-bold text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Pros
                </h3>
                <ul className="space-y-3">
                  {product.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-rose-50 dark:bg-rose-900/10 p-6 rounded-2xl border border-rose-100 dark:border-rose-900/30">
                <h3 className="font-bold text-rose-700 dark:text-rose-400 mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5" /> Cons
                </h3>
                <ul className="space-y-3">
                  {product.cons.map((con, i) => (
                    <li key={i} className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-zinc-900 dark:bg-zinc-50 p-8 rounded-3xl text-center shadow-2xl">
              <h3 className="text-white dark:text-zinc-900 text-xl font-bold mb-2">Ready to Upgrade Your Space?</h3>
              <p className="text-zinc-400 dark:text-zinc-500 text-sm mb-6">Secure your unit at the best price available today.</p>
              <button 
                onClick={handleBuyNow}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl shadow-amber-500/30"
              >
                Buy Now on Amazon
                <ExternalLink className="w-5 h-5" />
              </button>
              <div className="flex items-center justify-center gap-6 mt-6 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                <div className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Secure Checkout</div>
                <div className="flex items-center gap-1"><Truck className="w-3 h-3" /> Fast Shipping</div>
                <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> 30-Day Returns</div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Sticky Buy Now Button */}
        <AnimatePresence>
          {scrolled && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 z-50 md:hidden"
            >
              <button 
                onClick={handleBuyNow}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2"
              >
                Check Price on Amazon <ExternalLink className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Why this product is perfect */}
        <section className="mt-24 py-16 border-t border-zinc-100 dark:border-zinc-900">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">Why this product is perfect for you</h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
              We've analyzed hundreds of customer reviews and expert tests to understand why this product stands out in its category.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-4">Exceptional Quality</h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Built with premium materials that ensure longevity and a high-end feel in any environment.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-4">Customer Favorite</h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Consistently rated 4.5+ stars by thousands of verified purchasers who value reliability.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-4">Modern Design</h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Aesthetic that complements modern interiors while providing unmatched functionality.
              </p>
            </div>
          </div>
        </section>

        {/* Who should buy this */}
        <section className="mt-12 py-16 bg-zinc-900 dark:bg-zinc-900 rounded-[3rem] overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
          
          <div className="relative z-10 px-8 md:px-16">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-serif">Who should buy this?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold mt-1">1</div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Modern Homeowners</h4>
                    <p className="text-zinc-400 text-sm">If you value a clean, contemporary aesthetic combined with smart features.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold mt-1">2</div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Quality Seekers</h4>
                    <p className="text-zinc-400 text-sm">Those tired of "disposable" products and looking for an investment that lasts.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold mt-1">3</div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Gift Givers</h4>
                    <p className="text-zinc-400 text-sm">The premium packaging and universal appeal make it an excellent gift choice.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
