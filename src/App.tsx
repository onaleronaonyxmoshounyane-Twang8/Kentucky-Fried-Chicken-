import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ShoppingCart, MapPin, Star, 
  ChevronRight, Clock, Truck, ShieldCheck, 
  Tag, Facebook, Instagram, Twitter, Search
} from 'lucide-react';

const KFC_RED = "#E4002B";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour countdown

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className={`text-3xl font-black tracking-tighter ${scrolled ? 'text-kfc-red' : 'text-white'}`}>KFC</span>
            <div className={`flex flex-col -space-y-1 ${scrolled ? 'text-black' : 'text-white'}`}>
              <span className="text-[8px] font-bold uppercase tracking-widest">Kentucky Fried Chicken</span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className={`hidden md:flex space-x-8 font-bold uppercase text-sm tracking-wide ${scrolled ? 'text-gray-800' : 'text-white'}`}>
            <a href="#" className="hover:text-kfc-red transition-colors">Home</a>
            <a href="#menu" className="hover:text-kfc-red transition-colors">Menu</a>
            <a href="#deals" className="hover:text-kfc-red transition-colors">Deals</a>
            <a href="#locations" className="hover:text-kfc-red transition-colors">Locations</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden sm:block bg-kfc-red text-white px-6 py-2 rounded-full font-bold uppercase text-sm hover:bg-red-700 transition-all transform hover:scale-105">
              Order Now
            </button>
            <button 
              className="md:hidden" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className={scrolled ? 'text-black' : 'text-white'} /> : <Menu className={scrolled ? 'text-black' : 'text-white'} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            <a href="#" className="text-2xl font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#menu" className="text-2xl font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Menu</a>
            <a href="#deals" className="text-2xl font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Deals</a>
            <a href="#locations" className="text-2xl font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Locations</a>
            <button className="bg-kfc-red text-white mt-4 px-10 py-4 rounded-full font-bold uppercase">
              Order Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=1920&h=1080" 
            alt="Delicious KFC Chicken" 
            className="w-full h-full object-cover filter brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black uppercase mb-4 tracking-tighter">Finger Lickin' <span className="text-kfc-red">Good</span></h1>
            <p className="text-xl md:text-2xl font-medium mb-10 max-w-2xl mx-auto text-gray-200">
              Hot, fresh, and irresistibly crispy. Experience the secret recipe that made the world fall in love with chicken.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="w-full sm:w-auto bg-kfc-red text-white px-10 py-5 rounded-full font-extrabold uppercase text-lg hover:bg-orange-600 transition-all shadow-xl hover:shadow-red-500/20">
                Order Online
              </button>
              <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full font-extrabold uppercase text-lg hover:bg-white hover:text-black transition-all">
                View Menu
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section id="menu" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">Our Featured Menu</h2>
            <div className="w-20 h-1.5 bg-kfc-red mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: 1, name: "Original Recipe Chicken", price: "$14.99", desc: "Our legendary 11 herbs and spices recipe.", img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800" },
              { id: 2, name: "Zinger Burger", price: "$6.49", desc: "Spicy chicken fillet, lettuce, and mayo.", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=800" },
              { id: 3, name: "Family Bucket Meal", price: "$29.99", desc: "10 pieces of chicken, 2 large sides, 4 biscuits.", img: "https://images.unsplash.com/photo-1594759060597-29367c9c0f99?auto=format&fit=crop&q=80&w=800" },
              { id: 4, name: "Twister Wrap", price: "$5.99", desc: "Tortilla wrap with crispy tenders and salad.", img: "https://images.unsplash.com/photo-1528735000313-039ec3a473b0?auto=format&fit=crop&q=80&w=800" },
              { id: 5, name: "Popcorn Chicken", price: "$7.99", desc: "Bite-sized pieces of pure chicken breast.", img: "https://images.unsplash.com/photo-1623945359670-4d431be7a1f5?auto=format&fit=crop&q=80&w=800" },
              { id: 6, name: "Coleslaw Side", price: "$3.49", desc: "Freshly chopped cabbage and carrots.", img: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=800" }
            ].map((item, idx) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="h-64 overflow-hidden relative group">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-kfc-red text-white py-1 px-3 rounded-full font-bold text-sm">
                    Popular
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-extrabold uppercase">{item.name}</h3>
                    <span className="text-kfc-red font-black text-xl">{item.price}</span>
                  </div>
                  <p className="text-gray-500 mb-6">{item.desc}</p>
                  <button className="w-full flex items-center justify-center space-x-2 border-2 border-black py-3 rounded-full font-bold uppercase hover:bg-black hover:text-white transition-all group">
                    <span>Add to Cart</span>
                    <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals & Promotions */}
      <section id="deals" className="py-24 bg-kfc-red text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 opacity-10">
          <Tag size={400} />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">Hot Deals for You</h2>
            <p className="text-white/80 text-lg uppercase tracking-widest font-bold">Limited time offers</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white text-black p-10 rounded-3xl flex flex-col justify-between h-full transform -rotate-1 shadow-2xl">
              <div>
                <span className="bg-orange-500 text-white px-3 py-1 rounded-md text-xs font-bold uppercase mb-4 inline-block">Flash Sale</span>
                <h3 className="text-3xl font-black uppercase mb-4 leading-tight">Weekend Family Bucket</h3>
                <p className="text-gray-600 mb-6">Get 15 pieces of chicken plus 3 large sides for the price of 10!</p>
                <div className="flex items-center space-x-2 text-kfc-red mb-8">
                  <Clock size={20} />
                  <span className="font-mono text-2xl font-bold">{formatTime(timeLeft)}</span>
                </div>
              </div>
              <button className="bg-black text-white py-4 px-8 rounded-xl font-bold uppercase w-full">Claim Offer</button>
            </div>

            <div className="bg-kfc-dark p-10 rounded-3xl flex flex-col justify-between h-full transform lg:scale-110 z-20 shadow-2xl">
              <div>
                <span className="bg-kfc-red text-white px-3 py-1 rounded-md text-xs font-bold uppercase mb-4 inline-block">Best Value</span>
                <h3 className="text-3xl font-black uppercase mb-4 text-white leading-tight">Student Meal Deal</h3>
                <p className="text-gray-400 mb-6">Burger, fries, and a drink for just $5.99 with valid student ID.</p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-kfc-red rounded-full"></div>
                    <span className="text-sm font-medium">Valid Mon-Fri</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-kfc-red rounded-full"></div>
                    <span className="text-sm font-medium">In-store only</span>
                  </li>
                </ul>
              </div>
              <button className="bg-kfc-red text-white py-4 px-8 rounded-xl font-bold uppercase w-full">Learn More</button>
            </div>

            <div className="bg-white text-black p-10 rounded-3xl flex flex-col justify-between h-full transform rotate-1 shadow-2xl">
              <div>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase mb-4 inline-block">New Arrival</span>
                <h3 className="text-3xl font-black uppercase mb-4 leading-tight">The Twister Party</h3>
                <p className="text-gray-600 mb-6">4 Twister wraps + large popcorn chicken and family fries.</p>
                <div className="text-4xl font-black text-kfc-red mb-8">$24.99</div>
              </div>
              <button className="bg-black text-white py-4 px-8 rounded-xl font-bold uppercase w-full">Order Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Clock className="text-kfc-red" size={48} />, title: "Secret Recipe", desc: "11 herbs & spices" },
              { icon: <Truck className="text-kfc-red" size={48} />, title: "Hot Delivery", desc: "Under 30 minutes" },
              { icon: <ShieldCheck className="text-kfc-red" size={48} />, title: "Quality Chicken", desc: "100% farm fresh" },
              { icon: <Tag className="text-kfc-red" size={48} />, title: "Best Value", desc: "Great deals daily" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform text-white">
                  <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-kfc-red/5 transition-colors">
                    {feature.icon}
                  </div>
                </div>
                <h4 className="text-xl font-black uppercase mb-2">{feature.title}</h4>
                <p className="text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">Finger Lickin' Love</h2>
            <p className="text-gray-400 capitalize">Hear from our favorite chicken lovers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "John Doe", rating: 5, text: "The crispiness is unmatched. Every single piece was cooked to perfection. Five stars!", img: "https://randomuser.me/api/portraits/men/32.jpg" },
              { name: "Sarah Williams", rating: 5, text: "Fast delivery and the chicken arrived steaming hot! The Family Bucket is such a great deal.", img: "https://randomuser.me/api/portraits/women/44.jpg" },
              { name: "Michael Chen", rating: 4, text: "The Zinger burger actually has a kick to it. Most 'spicy' burgers are bland, but not KFC's!", img: "https://randomuser.me/api/portraits/men/67.jpg" }
            ].map((review, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all">
                <div className="flex space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg italic mb-8 text-gray-300">"{review.text}"</p>
                <div className="flex items-center space-x-3">
                  <img src={review.img} className="w-12 h-12 rounded-full border-2 border-kfc-red" alt={review.name} />
                  <span className="font-bold uppercase tracking-wide">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Finder */}
      <section id="locations" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-gray-50 rounded-[40px] p-8 md:p-16 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0 md:pr-12">
              <h2 className="text-4xl font-black uppercase mb-6 leading-tight">Find A KFC <span className="text-kfc-red">Near You</span></h2>
              <p className="text-gray-600 mb-8">Enter your city or zip code to find the nearest bucket of crispy goodness.</p>
              <div className="bg-white p-2 rounded-full shadow-lg flex items-center pr-2">
                <div className="pl-6 text-gray-400">
                  <MapPin size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="Enter your city..." 
                  className="flex-1 py-4 px-4 bg-transparent focus:outline-none font-bold placeholder:text-gray-300"
                />
                <button className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase hover:bg-kfc-red transition-colors flex items-center space-x-2">
                  <span>Search</span>
                  <Search size={18} />
                </button>
              </div>
            </div>
            <div className="md:w-1/2 space-y-4">
              {[
                { name: "KFC Downtown", addr: "123 Fried St, New York", hrs: "10AM - 11PM" },
                { name: "KFC Riverside", addr: "45 River Rd, Brooklyn", hrs: "9AM - 12AM" },
                { name: "KFC Uptown", addr: "88 Wing Ave, Queens", hrs: "10AM - 10PM" }
              ].map((loc, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex justify-between items-center border border-gray-100">
                  <div>
                    <h5 className="font-bold uppercase text-sm mb-1">{loc.name}</h5>
                    <p className="text-xs text-gray-500">{loc.addr}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">Open Hours</span>
                    <span className="text-xs font-bold text-green-600">{loc.hrs}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-kfc-dark text-white pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <span className="text-4xl font-black tracking-tighter text-kfc-red">KFC</span>
              </div>
              <p className="text-gray-400 max-w-xs">
                Making the world a crispier place, one piece of chicken at a time. Original Recipe since 1952.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-kfc-red transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-kfc-red transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-kfc-red transition-colors">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            <div>
              <h6 className="font-bold uppercase text-sm tracking-widest mb-8 border-b border-kfc-red w-fit pb-1">Quick Links</h6>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About KFC</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Full Menu</a></li>
                <li><a href="#deals" className="hover:text-white transition-colors">Special Offers</a></li>
                <li><a href="#locations" className="hover:text-white transition-colors">Find a Store</a></li>
              </ul>
            </div>

            <div>
              <h6 className="font-bold uppercase text-sm tracking-widest mb-8 border-b border-kfc-red w-fit pb-1">Legal</h6>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Settings</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Responsible Sourcing</a></li>
              </ul>
            </div>

            <div>
              <h6 className="font-bold uppercase text-sm tracking-widest mb-8 border-b border-kfc-red w-fit pb-1">Newsletter</h6>
              <p className="text-gray-400 mb-6 text-sm">Join our Crisp Club for exclusive secrets and deals!</p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-kfc-red transition-colors"
                />
                <button className="w-full bg-kfc-red text-white py-3 rounded-xl font-bold uppercase text-sm">Subscribe</button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            <p>© {new Date().getFullYear()} KFC Corporation. All Rights Reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Accessibility</a>
              <a href="#" className="hover:text-white">UK Modern Slavery Act</a>
              <a href="#" className="hover:text-white">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
