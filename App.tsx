
import React, { useState, useEffect, useRef } from 'react';

const HamburgerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="48" d="M88 152h336M88 256h336M88 360h336"></path>
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" d="M368 368L144 144M368 144L144 368"></path>
    </svg>
);

const SocialIcons = {
  Facebook: (props: {className?: string}) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
  ),
  Twitter: (props: {className?: string}) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.295 1.613 4.212 3.748 4.654-.757.205-1.548.263-2.363.088.618 1.952 2.404 3.372 4.522 3.411-1.673 1.309-3.793 2.088-6.085 2.088-.398 0-.79-.023-1.175-.068 2.149 1.384 4.707 2.196 7.447 2.196 8.92 0 13.801-7.512 13.637-14.073.963-.695 1.789-1.562 2.457-2.54z" /></svg>
  ),
  Instagram: (props: {className?: string}) => (
     <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.012-3.584.07-4.85c.148-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c0-.795-.645-1.44-1.441-1.44z" /></svg>
  ),
  LinkedIn: (props: {className?: string}) => (
     <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" /></svg>
  )
};

const NavLinks: React.FC<{ isMobile?: boolean }> = ({ isMobile = false }) => {
  const navItems = ['Home', 'About', 'My Blog', 'Contact'];
  const baseClasses = "text-brand-off-white hover:text-brand-light-green transition-colors duration-300";
  
  if (isMobile) {
    return (
      <nav className="flex flex-col items-center justify-center h-full space-y-8">
        {navItems.map(item => (
          <a key={item} href="#" className={`${baseClasses} text-3xl font-serif`}>{item}</a>
        ))}
      </nav>
    );
  }

  return (
    <nav className="hidden md:flex items-center space-x-10">
      {navItems.map(item => (
        <a key={item} href="#" className={`${baseClasses} text-sm font-light tracking-wider`}>{item}</a>
      ))}
    </nav>
  );
};

const MobileMenu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-brand-dark-green z-50 flex flex-col p-8 md:hidden">
      <div className="flex justify-end">
        <button onClick={onClose} aria-label="Close menu">
          <CloseIcon className="w-8 h-8 text-brand-off-white" />
        </button>
      </div>
      <NavLinks isMobile />
    </div>
  );
};

const AboutSection: React.FC = () => {
  return (
    <section className="bg-white text-brand-dark-green py-16 md:py-24 px-8 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        {/* Text content */}
        <div>
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">
            <span className="text-brand-medium-green">This Is </span>
            <span className="text-brand-dark-green font-normal tracking-wide">WANJIKU</span>
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed font-light">
            <p>
              Wanjiku is more than a writer—she's a storyteller of the unseen. Through her words, she paints vivid landscapes of nature's beauty, channels the quiet strength of universal energy, and captures the soulful rhythms that connect us all. Her writing is a gentle invitation to pause, breathe, and rediscover the magic woven into everyday life.
            </p>
            <p>
              Beyond the page, Wanjiku carries an effortless sense of style that mirrors her artistry—elegant, bold, and deeply authentic. Whether she is exploring the whisper of the wind through trees, reflecting on the mysteries of the soul, or curating her own timeless fashion, Wanjiku embodies creativity in every form. Her work is not just read—it is felt.
            </p>
          </div>
           <a
              href="#"
              className="mt-10 inline-block bg-brand-medium-green text-brand-off-white px-10 py-3 self-start border border-transparent hover:bg-opacity-80 hover:border-brand-light-green transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-light-green focus:ring-opacity-50"
            >
              Read More
            </a>
        </div>
        {/* Image */}
        <div>
            <img 
              src="https://images.unsplash.com/photo-1599330283474-706d819e697c?q=80&w=1974&auto=format&fit=crop"
              alt="A smiling Wanjiku sitting on the grass under a tree, with a journal"
              className="w-full h-auto object-cover"
            />
        </div>
      </div>
    </section>
  );
};

const blogPosts = [
  {
    id: 1,
    title: 'Dancing with Universal Energy',
    icon: '✨',
    description: "What if the universe isn't distant, but alive within us—guiding, shaping, and flowing through our everyday choices? Step into a journey of alignment and inner awakening.",
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d579a24c6?q=80&w=2072&auto=format&fit=crop',
    style: 'image_bg'
  },
  {
    id: 2,
    title: 'The Language of Trees',
    icon: '🌿',
    description: 'Every tree holds a story—rooted in silence, whispered through leaves, and carried by the wind. Discover how nature speaks when we slow down enough to listen.',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop',
    style: 'card_bg',
    bgColor: 'bg-purple-50'
  },
  {
    id: 3,
    title: 'The Soul of Style',
    icon: '👗',
    description: "Style isn't just fashion—it's the poetry of self-expression. Explore how what we wear becomes an extension of the soul, carrying stories beyond words.",
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop',
    style: 'card_bg',
    bgColor: 'bg-gray-100'
  },
   {
    id: 4,
    title: 'Whispers of the Ancestors',
    icon: '⏳',
    description: 'Connecting with our roots gives us wings. A reflection on heritage, memory, and how the past continually shapes our present.',
    imageUrl: 'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?q=80&w=2070&auto=format&fit=crop',
    style: 'image_bg',
  },
];


const BlogSection: React.FC = () => {
  const scrollingPosts = [...blogPosts, ...blogPosts]; // Duplicate for seamless loop

  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-dark-green text-brand-off-white md:w-11/12 lg:w-10/11 rounded-r-[3rem] p-8 md:p-16 relative scroller-container">
          <h2 className="text-3xl font-serif font-light tracking-wider mb-8">FROM MY BLOG</h2>
          
          <div className="overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
             <div className="flex space-x-8 pb-8 scroller">
              {scrollingPosts.map((post, index) => (
                <div key={`${post.id}-${index}`} className="flex-shrink-0 w-80">
                  <a href="#" className="group block h-full">
                    <div className="h-full flex flex-col justify-between">
                      <div className="relative transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-[0_10px_30px_-5px_rgba(192,132,252,0.4)]">
                        {post.style === 'image_bg' ? (
                          <div 
                            className="relative h-96 w-full p-6 flex flex-col justify-start bg-cover bg-center overflow-hidden"
                          >
                             <div 
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-in-out group-hover:scale-105"
                                style={{backgroundImage: `url(${post.imageUrl})`}}
                             ></div>
                             <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-colors duration-300"></div>
                             <div className="relative z-10 text-white">
                               <h3 className="font-serif text-lg">{post.icon} {post.title}</h3>
                               <p className="text-sm font-light mt-4">{post.description}</p>
                             </div>
                          </div>
                        ) : (
                          <div className={`h-96 w-full ${post.bgColor} p-6 flex flex-col justify-start text-brand-dark-green`}>
                            <div className="overflow-hidden h-48 mb-4">
                                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105" />
                            </div>
                            <h3 className="font-serif text-lg">{post.icon} {post.title}</h3>
                            <p className="text-sm font-light mt-2 text-gray-600">{post.description}</p>
                          </div>
                        )}
                      </div>
                      <div className="mt-6 text-brand-off-white font-light tracking-wider group-hover:text-brand-light-green transition-colors">Read</div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const artPieces = [
  { id: 1, title: 'Abstract Strokes', imageUrl: 'https://images.unsplash.com/photo-1531839154363-d3116867054f?q=80&w=1974&auto=format&fit=crop' },
  { id: 2, title: 'Renaissance Heavens', imageUrl: 'https://images.unsplash.com/photo-1615887252009-527878d655f3?q=80&w=1964&auto=format&fit=crop' },
  { id: 3, title: 'Modern Gallery', imageUrl: 'https://images.unsplash.com/photo-1581017446333-f7a95079a0bf?q=80&w=2072&auto=format&fit=crop' },
  { id: 4, title: 'Sculpted Forms', imageUrl: 'https://images.unsplash.com/photo-1617793549280-7b3b45155c2d?q=80&w=1974&auto=format&fit=crop' },
  { id: 5, title: 'Impressionist Light', imageUrl: 'https://images.unsplash.com/photo-1549887552-cb1072695284?q=80&w=2070&auto=format&fit=crop' },
  { id: 6, title: 'Digital Creation', imageUrl: 'https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?q=80&w=2070&auto=format&fit=crop' },
];

const ArtCurationSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % artPieces.length);
    }, 3500); // Auto-slide every 3.5 seconds

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-dark-green text-brand-off-white md:w-11/12 ml-auto rounded-l-[3rem] p-8 md:p-16 relative">
          <h2 className="text-3xl font-serif font-light tracking-wider mb-12 text-right">
            MY ART CURATION
          </h2>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out items-center"
              style={{ transform: `translateX(calc(30% - ${currentIndex * 45}%))` }}
            >
              {artPieces.map((art, index) => (
                <div key={art.id} className="flex-shrink-0 w-[40%] mx-[2.5%] transition-transform duration-500">
                  <div
                    className="flex flex-col items-center transition-transform duration-500"
                    style={{ transform: `scale(${currentIndex === index ? 1 : 0.9})`}}
                  >
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      className="w-full h-[450px] object-cover shadow-lg"
                    />
                    <a href="#" className="mt-6 text-center w-full font-light tracking-wider hover:text-brand-light-green transition-colors">
                      View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center items-center space-x-4 mt-10">
            {artPieces.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ease-in-out ${
                  currentIndex === index
                    ? 'bg-white scale-110'
                    : 'bg-brand-medium-green hover:bg-opacity-80'
                }`}
                aria-label={`Go to art piece ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AnimatedStat: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  // Fix: Use ReturnType<typeof setInterval> for the timer ref type, as NodeJS.Timeout is not available in the browser.
  const animationTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (animationTimer.current) {
            clearInterval(animationTimer.current);
          }

          let start = 0;
          const end = value;
          if (start === end) return;

          const duration = 2000;
          const incrementTime = Math.max(1, duration / end);

          animationTimer.current = setInterval(() => {
            start += 1;
            if (start > end) {
                start = end;
            }
            setCount(start);
            if (start === end && animationTimer.current) {
                clearInterval(animationTimer.current);
            }
          }, incrementTime);
        } else {
          if (animationTimer.current) {
            clearInterval(animationTimer.current);
          }
          setCount(0);
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      if (animationTimer.current) {
        clearInterval(animationTimer.current);
      }
    };
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-5xl md:text-7xl font-bold">{count}+</p>
      <p className="text-sm uppercase tracking-widest mt-2">{label}</p>
    </div>
  );
};

const StatsSection: React.FC = () => {
  const stats = [
    { value: 50, label: 'Projects' },
    { value: 20, label: 'Collaborations' },
    { value: 15, label: 'Publications' },
    { value: 10, label: 'Exhibitions' },
  ];

  return (
    <section className="relative bg-black text-white py-20 md:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop')",
          opacity: 0.3
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-50 z-0"></div>
      <div className="relative max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-8 z-10">
        {stats.map(stat => (
          <AnimatedStat key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark-green text-brand-off-white font-light">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-serif tracking-wider mb-4">Wanjiku</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              A passionate storyteller, art curator, and writer dedicated to exploring the intersections of nature, art, and the human spirit.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" aria-label="Facebook" className="text-brand-off-white hover:text-brand-light-green transition-colors"><SocialIcons.Facebook className="w-6 h-6" /></a>
              <a href="#" aria-label="Twitter" className="text-brand-off-white hover:text-brand-light-green transition-colors"><SocialIcons.Twitter className="w-6 h-6" /></a>
              <a href="#" aria-label="Instagram" className="text-brand-off-white hover:text-brand-light-green transition-colors"><SocialIcons.Instagram className="w-6 h-6" /></a>
              <a href="#" aria-label="LinkedIn" className="text-brand-off-white hover:text-brand-light-green transition-colors"><SocialIcons.LinkedIn className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-serif tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-light-green transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-brand-light-green transition-colors">About</a></li>
              <li><a href="#" className="hover:text-brand-light-green transition-colors">My Blog</a></li>
              <li><a href="#" className="hover:text-brand-light-green transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="text-xl font-serif tracking-wider mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <span className="mt-1 mr-3">&#9993;</span>
                <a href="mailto:contact@wanjiku.com" className="hover:text-brand-light-green transition-colors">contact@wanjiku.com</a>
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-3">&#128205;</span>
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-t border-brand-medium-green mt-12 mb-8 opacity-50" />
        
        <div className="text-center text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Wanjiku. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};


function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const roles = ['Art Curator', 'Writer', 'Social Media Manager'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setCurrentRoleIndex(prevIndex => (prevIndex + 1) % roles.length);
    }, 2500); // Change role every 2.5 seconds

    return () => clearInterval(roleInterval);
  }, []);


  return (
    <div className="bg-brand-dark-green font-sans text-brand-off-white">
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      
      <main className="bg-white">
        <section className="flex flex-col md:flex-row min-h-screen">
          <div className="w-full md:w-3/5 bg-brand-dark-green flex flex-col p-8 md:p-16">
            <header className="w-full">
              <NavLinks />
            </header>

            <div className="flex-grow flex flex-col justify-center">
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brand-off-white leading-snug font-light">
                Hi, My name is Wanjiku. <br />
                I am a{' '}
                <span className="inline-block relative h-[1.2em] w-[450px] overflow-hidden align-bottom">
                  {roles.map((role, index) => (
                    <span
                      key={index}
                      className="text-brand-light-green absolute bottom-0 left-0 transition-transform duration-700 ease-in-out"
                      style={{
                        transform: `translateY(${(index - currentRoleIndex) * 100}%)`,
                      }}
                    >
                      {role}
                    </span>
                  ))}
                </span>
              </h1>
              <p className="mt-8 text-sm md:text-base leading-relaxed text-gray-300 max-w-md font-light">
                Welcome to a space where words breathe, style speaks, and the soul finds its reflection. Wanjiku writes with the rhythm of nature, the wisdom of universal energy, and the elegance of timeless expression. Her stories are not just read—they are felt, stirring something deep within you.
                <br /><br />
                Every page is an invitation: to wander through forests of thought, to dance with unseen forces, to rediscover beauty in the everyday. Here, the poetic meets the practical, and style becomes a language of its own.
                <br /><br />
                This is not just a website—it’s an experience. ✨
              </p>

              <a
                href="#"
                className="mt-12 bg-brand-medium-green text-brand-off-white px-10 py-3 self-start border border-transparent hover:bg-opacity-80 hover:border-brand-light-green transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-light-green focus:ring-opacity-50"
              >
                Explore
              </a>
            </div>
          </div>

          <div className="w-full md:w-2/5 h-64 md:h-screen relative">
            <div className="absolute top-0 right-0 p-6 md:hidden z-10">
              <button onClick={() => setIsMenuOpen(true)} aria-label="Open menu">
                <HamburgerIcon className="w-8 h-8 text-white mix-blend-difference" />
              </button>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1506880018603-c03b14a2ae03?q=80&w=1974&auto=format&fit=crop" 
              alt="An open book with a small flower resting on its pages, set against a serene lake backdrop"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <AboutSection />
        <BlogSection />
        <ArtCurationSection />
        <StatsSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
