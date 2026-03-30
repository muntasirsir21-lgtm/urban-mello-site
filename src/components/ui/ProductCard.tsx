import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Star, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { Product } from '../../types';
import { trackClick } from '../../lib/tracking';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const handleAffiliateClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    await trackClick(product.id, product.title, 'Amazon');
    window.open(product.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`group relative flex flex-col bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border ${product.isBestOverall ? 'border-amber-500 shadow-amber-500/20 shadow-2xl' : 'border-zinc-200 dark:border-zinc-800 shadow-xl'} transition-all hover:-translate-y-2 duration-500`}>
      {product.isBestOverall && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-amber-500 text-white px-6 py-1.5 rounded-b-2xl text-xs font-black tracking-widest uppercase z-10 shadow-lg">
          Best Overall Choice
        </div>
      )}
      
      <Link to={`/product/${product.id}`} className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800 block">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-zinc-50 px-6 py-2 rounded-full font-bold text-sm backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            View Details
          </span>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <Link to={`/product/${product.id}`} className="hover:text-amber-600 transition-colors">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 font-serif line-clamp-2 leading-tight">
              {product.title}
            </h3>
          </Link>
          <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-900/30 px-3 py-1 rounded-full border border-amber-100 dark:border-amber-900/50">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span className="text-sm font-bold text-amber-700 dark:text-amber-400">{product.rating}</span>
          </div>
        </div>

        <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 line-clamp-3 leading-relaxed">
          {product.description}
        </p>

        <div className="grid grid-cols-1 gap-3 mb-8">
          {product.pros && product.pros.slice(0, 2).map((pro, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{pro}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto space-y-3">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-black text-zinc-900 dark:text-zinc-50">${product.price}</span>
            <Link to={`/product/${product.id}`} className="text-amber-600 dark:text-amber-500 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Full Review <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <a 
            href={product.affiliateUrl}
            onClick={handleAffiliateClick}
            className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white py-4 px-6 rounded-2xl font-bold transition-all shadow-lg shadow-amber-500/30"
          >
            Check Price on Amazon
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

