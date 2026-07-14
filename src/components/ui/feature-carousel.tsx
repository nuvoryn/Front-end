import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button'; 
import { cn } from '@/lib/utils'; 

// --- TYPES ---
interface FeatureItem {
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

interface HeroProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  subtitle: string;
  images: FeatureItem[];
}

// --- HERO SECTION COMPONENT ---
export const HeroSection = React.forwardRef<HTMLDivElement, HeroProps>(
  ({ title, subtitle, images, className, ...props }, ref) => {
    const [currentIndex, setCurrentIndex] = React.useState(Math.floor(images.length / 2));

    const handleNext = React.useCallback(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, [images.length]);

    const handlePrev = () => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };
    
    React.useEffect(() => {
        const timer = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(timer);
    }, [handleNext]);

    const activeFeature = images[currentIndex];

    return (
      <div
        ref={ref}
        className={cn(
          'relative w-full flex flex-col items-center justify-center overflow-x-hidden bg-[#051F20] text-white p-4',
          className
        )}
        {...props}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" aria-hidden="true">
            <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(163,230,53,0.15),rgba(255,255,255,0))]"></div>
            <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(13,74,71,0.5),rgba(255,255,255,0))]"></div>
        </div>

        {/* Content Container - Split Layout */}
        <div className="z-10 flex w-full flex-col lg:flex-row items-center lg:items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Header & Dynamic Content */}
          <div className="flex-1 w-full space-y-6 text-left max-w-xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3E635] font-sub">Features</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
              {title}
            </h2>
            <p className="text-[#D9E5DD]/75 md:text-xl font-sub">
              {subtitle}
            </p>

            {/* Dynamic Content that changes with the carousel */}
            <div className="mt-8 pt-8 border-t border-[#A3E635]/20 min-h-[140px] flex flex-col justify-center transition-all duration-500">
               <h3 className="text-2xl font-bold text-white mb-3">
                  {activeFeature.title || activeFeature.alt}
               </h3>
               {activeFeature.description && (
                 <p className="text-[#D9E5DD]/70 text-lg leading-relaxed font-sub">
                    {activeFeature.description}
                 </p>
               )}
               
               {/* Controls for the left side (optional, nice for alignment) */}
               <div className="flex gap-4 mt-8">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full h-10 w-10 bg-[#0D4A47]/80 hover:bg-[#A3E635] hover:text-[#051F20] text-white border-[#A3E635]/30 transition-colors"
                    onClick={handlePrev}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full h-10 w-10 bg-[#0D4A47]/80 hover:bg-[#A3E635] hover:text-[#051F20] text-white border-[#A3E635]/30 transition-colors"
                    onClick={handleNext}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
               </div>
            </div>
          </div>

          {/* Right Column: Main Showcase Section (Carousel) */}
          <div className="flex-1 relative w-full max-w-[600px] h-[400px] md:h-[500px] flex items-center justify-center">
            {/* Carousel Wrapper */}
            <div className="relative w-full h-full flex items-center justify-center [perspective:1000px]">
              {images.map((image, index) => {
                const offset = index - currentIndex;
                const total = images.length;
                let pos = (offset + total) % total;
                if (pos > Math.floor(total / 2)) {
                  pos = pos - total;
                }

                const isCenter = pos === 0;
                const isAdjacent = Math.abs(pos) === 1;

                return (
                  <div
                    key={index}
                    className={cn(
                      'absolute w-48 h-80 sm:w-56 sm:h-96 md:w-64 md:h-[450px] transition-all duration-500 ease-in-out',
                      'flex flex-col items-center justify-center'
                    )}
                    style={{
                      transform: `
                        translateX(${(pos) * 55}%) 
                        scale(${isCenter ? 1 : isAdjacent ? 0.85 : 0.7})
                        rotateY(${(pos) * -15}deg)
                      `,
                      zIndex: isCenter ? 10 : isAdjacent ? 5 : 1,
                      opacity: isCenter ? 1 : isAdjacent ? 0.4 : 0,
                      filter: isCenter ? 'blur(0px)' : 'blur(4px)',
                      visibility: Math.abs(pos) > 1 ? 'hidden' : 'visible',
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="object-cover w-full h-full rounded-3xl border border-[#A3E635]/20 shadow-2xl cursor-pointer"
                      onClick={() => setCurrentIndex(index)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

HeroSection.displayName = 'HeroSection';
