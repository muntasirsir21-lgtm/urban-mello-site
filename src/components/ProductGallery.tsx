import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  videoUrl?: string;
  title: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images = [], videoUrl, title }) => {
  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.hostname.includes('youtube.com')) {
        const videoId = parsedUrl.searchParams.get('v');
        if (videoId) return `https://www.youtube.com/embed/${videoId}`;
        return null;
      } else if (parsedUrl.hostname.includes('youtu.be')) {
        const videoId = parsedUrl.pathname.slice(1);
        if (videoId) return `https://www.youtube.com/embed/${videoId}`;
        return null;
      } else if (parsedUrl.hostname.includes('vimeo.com')) {
        const videoId = parsedUrl.pathname.split('/').pop();
        if (videoId) return `https://player.vimeo.com/video/${videoId}`;
        return null;
      }
      return url;
    } catch (e) {
      return null;
    }
  };

  const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null;
  const slides = embedUrl ? [embedUrl, ...images] : images;
  const hasVideo = !!embedUrl;
  const [currentIndex, setCurrentIndex] = useState(0);

  if (slides.length === 0) {
    return (
      <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex items-center justify-center text-zinc-500">
        No images available
      </div>
    );
  }

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {hasVideo && currentIndex === 0 ? (
              <iframe
                src={slides[currentIndex]}
                className="w-full h-full"
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <img
                src={slides[currentIndex]}
                alt={`${title} - slide ${currentIndex + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            )}
          </motion.div>
        </AnimatePresence>
        
        {slides.length > 1 && (
          <>
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-zinc-900/80 p-2 rounded-full backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900 transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-zinc-900/80 p-2 rounded-full backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900 transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 ${currentIndex === index ? 'border-amber-500' : 'border-transparent'}`}
          >
            {hasVideo && index === 0 ? (
              <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
                <Play className="w-6 h-6 text-zinc-500" />
              </div>
            ) : (
              <img src={slide} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
