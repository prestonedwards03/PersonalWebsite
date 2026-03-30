import { useState, useEffect } from 'react';
import { Camera, MapPin, Mountain, Coffee, Music, Play } from 'lucide-react';
import FullScreenVideoPlayer from './FullScreenVideoPlayer';

function CityGallery({ galleries }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState([]);
  const [fullScreenVideo, setFullScreenVideo] = useState(null);

  const handleOptionClick = (index) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const handleVideoClick = (gallery, e) => {
    e.stopPropagation(); // Prevent tile expansion
    setFullScreenVideo(gallery);
  };

  useEffect(() => {
    const timers = [];

    galleries.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions(prev => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [galleries]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full bg-dark-bg-primary font-sans text-white">
      {/* Options Container */}
      <div className="flex w-full max-w-[900px] h-[400px] mx-auto items-stretch overflow-hidden relative">
        {galleries.map((gallery, index) => (
          <div
            key={index}
            className={`
              option relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out cursor-pointer
              ${activeIndex === index ? 'active' : ''}
            `}
            style={{
              ...(!gallery.isVideo && {
                backgroundImage: `url('${gallery.image}')`,
                backgroundSize: activeIndex === index ? 'auto 100%' : 'auto 120%',
                backgroundPosition: 'center'
              }),
              backfaceVisibility: 'hidden',
              opacity: animatedOptions.includes(index) ? 1 : 0,
              transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
              minWidth: '60px',
              minHeight: '100px',
              margin: 0,
              borderRadius: 0,
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: activeIndex === index ? '#64B5F6' : '#292929',
              backgroundColor: '#18181b',
              boxShadow: activeIndex === index
                ? '0 20px 60px rgba(100, 181, 246, 0.3)'
                : '0 10px 30px rgba(0,0,0,0.30)',
              flex: activeIndex === index ? '7 1 0%' : '1 1 0%',
              zIndex: activeIndex === index ? 10 : 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'flex-grow, box-shadow, background-size, background-position'
            }}
            onClick={() => handleOptionClick(index)}
          >
            {/* Shadow effect */}
            <div
              className="shadow absolute left-0 right-0 pointer-events-none transition-all duration-700 ease-in-out"
              style={{
                bottom: activeIndex === index ? '0' : '-40px',
                height: '120px',
                boxShadow: activeIndex === index
                  ? 'inset 0 -120px 120px -120px #000, inset 0 -120px 120px -80px #000'
                  : 'inset 0 -120px 0px -120px #000, inset 0 -120px 0px -80px #000'
              }}
            ></div>

            {/* Media content - video or image */}
            {gallery.isVideo ? (
              <div
                className="absolute inset-0 group cursor-pointer"
                onClick={(e) => handleVideoClick(gallery, e)}
                style={{ pointerEvents: 'auto' }}
              >
                <video
                  src={gallery.image}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all duration-300">
                  <div className="bg-accent-blue/0 group-hover:bg-accent-blue/90 rounded-full p-6 transform scale-75 group-hover:scale-100 transition-all duration-300">
                    <Play size={40} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="white" />
                  </div>
                </div>
              </div>
            ) : null}

            {/* Label with icon and info */}
            <div className="label absolute left-0 right-0 bottom-5 flex items-center justify-start h-12 z-2 pointer-events-none px-4 gap-3 w-full">
              <div className="icon min-w-[44px] max-w-[44px] h-[44px] flex items-center justify-center rounded-full bg-[rgba(32,32,32,0.85)] backdrop-blur-[10px] shadow-[0_1px_4px_rgba(0,0,0,0.18)] border-2 border-dark-border flex-shrink-0 flex-grow-0 transition-all duration-200">
                {gallery.icon}
              </div>
              <div className="info text-white whitespace-pre relative">
                <div
                  className="main font-bold text-lg transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {gallery.title}
                </div>
                <div
                  className="sub text-base text-dark-text-tertiary transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {gallery.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full-Screen Video Player */}
      <FullScreenVideoPlayer
        isOpen={fullScreenVideo !== null}
        onClose={() => setFullScreenVideo(null)}
        videoSrc={fullScreenVideo?.image}
        title={fullScreenVideo?.title}
      />
    </div>
  );
}

export default CityGallery;
