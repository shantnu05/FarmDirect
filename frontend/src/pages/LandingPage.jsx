// // import React, { useEffect, useRef, useState } from 'react';
// // import { useNavigate } from 'react-router-dom';

// // const C = {
// //   green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4',
// //   warmWhite: '#FAFAF7', brown: '#5C3D11', gold: '#F4A228',
// //   dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB',
// // };

// // const style = {
// //   injectCSS: `
// //     @keyframes floatUp {
// //       0% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
// //       50% { transform: translateY(-24px) rotate(8deg); opacity: 1; }
// //       100% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
// //     }
// //     @keyframes fadeInUp {
// //       from { opacity: 0; transform: translateY(40px); }
// //       to { opacity: 1; transform: translateY(0); }
// //     }
// //     @keyframes scrollBounce {
// //       0%,100% { transform: translateY(0); }
// //       50% { transform: translateY(8px); }
// //     }
// //     @keyframes shimmer {
// //       0% { background-position: -200% center; }
// //       100% { background-position: 200% center; }
// //     }
// //     @keyframes countUp { from { opacity: 0; transform: scale(0.7); } to { opacity: 1; transform: scale(1); } }
// //     .hero-veg { animation: floatUp 3s ease-in-out infinite; }
// //     .hero-veg:nth-child(2) { animation-delay: 0.5s; animation-duration: 3.8s; }
// //     .hero-veg:nth-child(3) { animation-delay: 1.1s; animation-duration: 4.2s; }
// //     .hero-veg:nth-child(4) { animation-delay: 1.7s; animation-duration: 3.5s; }
// //     .hero-veg:nth-child(5) { animation-delay: 2.2s; animation-duration: 4.8s; }
// //     .fade-in-up { animation: fadeInUp 0.7s ease forwards; }
// //     .scroll-bounce { animation: scrollBounce 1.5s ease-in-out infinite; }
// //     .stat-count { animation: countUp 0.5s ease forwards; }
// //     .nav-link:hover { color: #2D6A4F !important; }
// //     .cat-card:hover { transform: scale(1.04); box-shadow: 0 12px 40px rgba(45,106,79,0.18); }
// //     .cat-card { transition: all 0.25s cubic-bezier(0.4,0,0.2,1); }
// //     .testimonial-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(45,106,79,0.14); }
// //     .testimonial-card { transition: all 0.25s cubic-bezier(0.4,0,0.2,1); }
// //     .cta-btn:hover { filter: brightness(1.08); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(244,162,40,0.4); }
// //     .cta-btn { transition: all 0.2s cubic-bezier(0.4,0,0.2,1); }
// //     .outline-btn:hover { background: rgba(255,255,255,0.15) !important; transform: translateY(-2px); }
// //     .outline-btn { transition: all 0.2s cubic-bezier(0.4,0,0.2,1); }
// //     .nav-scrolled { background: rgba(255,255,255,0.97) !important; box-shadow: 0 2px 20px rgba(45,106,79,0.12) !important; }
// //     .hamburger-menu { display: none; }
// //     @media (max-width: 768px) {
// //       .nav-links-desktop { display: none !important; }
// //       .hamburger-menu { display: block !important; }
// //       .hero-title { font-size: 36px !important; }
// //       .hero-sub { font-size: 16px !important; }
// //       .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
// //       .how-grid { grid-template-columns: 1fr !important; }
// //       .mission-split { flex-direction: column !important; }
// //       .test-grid { grid-template-columns: 1fr !important; }
// //       .cat-scroll { gap: 12px !important; }
// //     }
// //   `
// // };

// // export default function LandingPage() {
// //   const navigate = useNavigate();
// //   const [navScrolled, setNavScrolled] = useState(false);
// //   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
// //   const statsRef = useRef(null);
// //   const [statsAnimated, setStatsAnimated] = useState(false);

// //   useEffect(() => {
// //     const onScroll = () => setNavScrolled(window.scrollY > 60);
// //     window.addEventListener('scroll', onScroll);
// //     return () => window.removeEventListener('scroll', onScroll);
// //   }, []);

// //   useEffect(() => {
// //     const observer = new IntersectionObserver(entries => {
// //       if (entries[0].isIntersecting && !statsAnimated) setStatsAnimated(true);
// //     }, { threshold: 0.4 });
// //     if (statsRef.current) observer.observe(statsRef.current);
// //     return () => observer.disconnect();
// //   }, [statsAnimated]);

// //   // Fade-in observer
// //   useEffect(() => {
// //     const els = document.querySelectorAll('.reveal');
// //     const observer = new IntersectionObserver(entries => {
// //       entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('fade-in-up'); });
// //     }, { threshold: 0.12 });
// //     els.forEach(el => observer.observe(el));
// //     return () => observer.disconnect();
// //   }, []);

// //   const testimonials = [
// //     { name: 'Suresh Patel', biz: 'Patel Kirana Store, Pune', text: 'FarmDirect changed how I source vegetables. Freshness is unbeatable and delivery is always on time. My customers have noticed the difference.', initial: 'S' },
// //     { name: 'Meena Sharma', biz: 'The Spice Garden Restaurant, Mumbai', text: "As a restaurant owner, quality is everything. FarmDirect's direct-from-farm model means I get produce that's literally 24 hours from harvest.", initial: 'M' },
// //     { name: 'Rajan Nair', biz: 'Hotel Green Palace, Kerala', text: "The dry fruits quality is exceptional — far better than what I was getting from wholesale markets. Pricing is also very competitive.", initial: 'R' },
// //   ];

// //   const categories = [
// //     { label: 'Fresh Vegetables', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', count: '20+ varieties' },
// //     { label: 'Seasonal Fruits', img: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400', count: '15+ varieties' },
// //     { label: 'Dry Fruits & Nuts', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400', count: '10+ varieties' },
// //     { label: 'Mushrooms', img: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=400', count: '5+ varieties' },
// //     { label: 'Leafy Greens', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400', count: '8+ varieties' },
// //   ];

// //   return (
// //     <div style={{ fontFamily: "'Inter', sans-serif", background: C.warmWhite, overflowX: 'hidden' }}>
// //       <style>{style.injectCSS}</style>

// //       {/* NAVBAR */}
// //       <nav className={navScrolled ? 'nav-scrolled' : ''} style={{
// //         position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
// //         background: navScrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
// //         padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
// //         height: 68, transition: 'all 0.3s ease',
// //       }}>
// //         <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
// //           <div style={{ width: 36, height: 36, background: C.green, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🌿</div>
// //           <div>
// //             <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: navScrolled ? C.dark : '#fff', letterSpacing: '-0.5px', lineHeight: 1.1 }}>FarmDirect</div>
// //             <div style={{ fontSize: 10, color: navScrolled ? C.muted : 'rgba(255,255,255,0.7)', letterSpacing: '0.5px', fontWeight: 500, textTransform: 'uppercase' }}>Connecting Farmers to Businesses</div>
// //           </div>
// //         </div>
// //         <div className="nav-links-desktop" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
// //           {['Home', 'How It Works', 'Products', 'Contact'].map(l => (
// //             <a key={l} href={`#${l.replace(/ /g, '-').toLowerCase()}`} className="nav-link"
// //               style={{ color: navScrolled ? C.dark : 'rgba(255,255,255,0.92)', textDecoration: 'none', fontSize: 14, fontWeight: 500, transition: 'color 0.2s' }}>{l}</a>
// //           ))}
// //         </div>
// //         <button className="hamburger-menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
// //           style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 24, color: navScrolled ? C.dark : '#fff' }}>☰</button>
// //         <button onClick={() => navigate('/login')} style={{
// //           background: C.green, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 22px',
// //           fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer',
// //           display: 'flex', alignItems: 'center', gap: 6,
// //         }}>Login →</button>
// //       </nav>

// //       {/* Mobile menu */}
// //       {mobileMenuOpen && (
// //         <div style={{ position: 'fixed', top: 68, left: 0, right: 0, zIndex: 99, background: '#fff', padding: '20px 5%', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: 16 }}>
// //           {['Home', 'How It Works', 'Products', 'Contact'].map(l => (
// //             <a key={l} href={`#${l.replace(/ /g, '-').toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}
// //               style={{ color: C.dark, textDecoration: 'none', fontSize: 16, fontWeight: 600, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>{l}</a>
// //           ))}
// //         </div>
// //       )}

// //       {/* ===== HERO ===== */}
// //       <section id="home" style={{
// //         minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center',
// //         background: `linear-gradient(135deg, #1a3d2b 0%, #2D6A4F 40%, #3a7a5c 70%, #1a3d2b 100%)`,
// //         overflow: 'hidden',
// //       }}>
// //         {/* Background image overlay */}
// //         <div style={{
// //           position: 'absolute', inset: 0, overflow: 'hidden',
// //         }}>
// //           <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600" alt="farm"
// //             style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18, filter: 'blur(3px)' }} />
// //         </div>
// //         {/* Gradient overlay */}
// //         <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(26,61,43,0.92) 0%, rgba(45,106,79,0.75) 50%, rgba(26,61,43,0.88) 100%)' }} />
// //         {/* Grain texture */}
// //         <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />

// //         {/* Floating vegetables */}
// //         <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
// //           {[
// //             { emoji: '🥕', top: '15%', left: '8%', size: 48 },
// //             { emoji: '🍅', top: '25%', right: '12%', size: 52 },
// //             { emoji: '🌽', top: '60%', left: '5%', size: 44 },
// //             { emoji: '🧅', bottom: '20%', right: '8%', size: 46 },
// //             { emoji: '🥦', top: '45%', right: '5%', size: 40 },
// //           ].map((v, i) => (
// //             <div key={i} className="hero-veg" style={{ position: 'absolute', fontSize: v.size, ...v, size: undefined, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>{v.emoji}</div>
// //           ))}
// //         </div>

// //         {/* Hero content */}
// //         <div style={{ position: 'relative', zIndex: 2, maxWidth: 1100, margin: '0 auto', padding: '100px 5% 80px', width: '100%' }}>
// //           <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(82,183,136,0.2)', border: '1px solid rgba(82,183,136,0.4)', borderRadius: 50, padding: '6px 16px', marginBottom: 28 }}>
// //             <span style={{ width: 8, height: 8, background: C.greenLight, borderRadius: '50%', display: 'inline-block' }}></span>
// //             <span style={{ color: C.greenLight, fontSize: 13, fontWeight: 600, letterSpacing: '0.5px' }}>Now serving 100+ partner businesses</span>
// //           </div>
// //           <h1 className="hero-title" style={{
// //             fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
// //             fontSize: 'clamp(38px, 6vw, 66px)', color: '#fff', margin: '0 0 20px',
// //             letterSpacing: '-1.5px', lineHeight: 1.08, maxWidth: 720,
// //           }}>
// //             From the Farm.<br />
// //             <span style={{ background: 'linear-gradient(90deg, #52B788, #F4A228)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>To Your Door.</span>
// //           </h1>
// //           <p className="hero-sub" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 18, lineHeight: 1.7, maxWidth: 560, margin: '0 0 36px', fontWeight: 400 }}>
// //             We source the freshest vegetables, fruits, and dry fruits directly from farmers — and deliver them straight to your store or restaurant. No middlemen, no delays.
// //           </p>

// //           {/* Trust badges */}
// //           <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 40 }}>
// //             {['🌱 Farm Fresh', '⏱ On-time Delivery', '💰 Best Prices', '🧾 GST Invoice'].map(b => (
// //               <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 500 }}>
// //                 <span>{b}</span>
// //               </div>
// //             ))}
// //           </div>

// //           <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
// //             <button className="cta-btn" onClick={() => navigate('/login')} style={{
// //               background: C.gold, color: C.dark, border: 'none', borderRadius: 12,
// //               padding: '14px 32px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700,
// //               fontSize: 16, cursor: 'pointer',
// //             }}>Become a Partner →</button>
// //             <button className="outline-btn" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} style={{
// //               background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)',
// //               borderRadius: 12, padding: '14px 32px', fontFamily: "'Plus Jakarta Sans', sans-serif",
// //               fontWeight: 600, fontSize: 16, cursor: 'pointer',
// //             }}>View Products</button>
// //           </div>
// //         </div>

// //         {/* Scroll indicator */}
// //         <div className="scroll-bounce" style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.5)', fontSize: 22, zIndex: 2 }}>↓</div>
// //       </section>

// //       {/* ===== SUPPLY CHAIN / HOW IT WORKS ===== */}
// //       <section id="how-it-works" style={{ padding: '96px 5%', background: '#fff' }}>
// //         <div style={{ maxWidth: 1100, margin: '0 auto' }}>
// //           <div style={{ textAlign: 'center', marginBottom: 60 }} className="reveal" style={{ opacity: 0 }}>
// //             <div style={{ display: 'inline-block', background: C.greenPale, color: C.green, borderRadius: 50, padding: '6px 18px', fontSize: 13, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 16 }}>Our Process</div>
// //             <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px,4vw,42px)', color: C.dark, margin: '0 0 12px', letterSpacing: '-0.5px' }}>Our Supply Chain Network</h2>
// //             <p style={{ color: C.muted, fontSize: 17, maxWidth: 500, margin: '0 auto' }}>From Farm to Your Business — transparent, direct, fresh</p>
// //           </div>

// //           {/* Supply chain flow */}
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 64 }}>
// //             {[
// //               { icon: '👨‍🌾', label: 'Farmer', sub: 'Quality Produce' },
// //               { icon: '🏪', label: 'Collection Center', sub: 'Aggregating Produce' },
// //               { icon: '⚖️', label: 'Sorting & Grading', sub: 'Quality Check' },
// //               { icon: '❄️', label: 'Same-Day Dispatch', sub: 'Ensuring Freshness' },
// //               { icon: '🛒', label: 'Your Business', sub: 'Reliable Supply' },
// //             ].map((step, i) => (
// //               <React.Fragment key={i}>
// //                 <div style={{ textAlign: 'center', padding: '20px 16px', minWidth: 120 }}>
// //                   <div style={{ width: 64, height: 64, background: C.greenPale, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 10px', border: `1.5px solid ${C.border}` }}>{step.icon}</div>
// //                   <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: C.dark, marginBottom: 2 }}>{step.label}</div>
// //                   <div style={{ fontSize: 11, color: C.muted, fontWeight: 500 }}>{step.sub}</div>
// //                 </div>
// //                 {i < 4 && <div style={{ color: C.green, fontSize: 22, fontWeight: 700, opacity: 0.5 }}>→</div>}
// //               </React.Fragment>
// //             ))}
// //           </div>

// //           {/* Steps */}
// //           <div className="how-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
// //             {[
// //               { icon: '🤝', step: '01', title: 'We Visit You', desc: 'Our team visits your store or restaurant, understands your needs, and onboards you as a partner.' },
// //               { icon: '📱', step: '02', title: 'You Place Orders', desc: 'Log in anytime and order what you need — from 5kg to 100kg of any product, delivered next day.' },
// //               { icon: '🚚', step: '03', title: 'We Deliver Fresh', desc: 'Fresh produce delivered straight to your doorstep, sourced directly from farms that morning.' },
// //             ].map((s, i) => (
// //               <div key={i} style={{ background: C.greenPale, borderRadius: 20, padding: '32px 28px', border: `1px solid ${C.border}`, position: 'relative', overflow: 'hidden' }}>
// //                 <div style={{ position: 'absolute', top: 16, right: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 52, color: C.green, opacity: 0.07 }}>{s.step}</div>
// //                 <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
// //                 <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 20, color: C.dark, margin: '0 0 10px', letterSpacing: '-0.3px' }}>{s.title}</h3>
// //                 <p style={{ color: C.muted, lineHeight: 1.7, margin: 0, fontSize: 15 }}>{s.desc}</p>
// //               </div>
// //             ))}
// //           </div>

// //           {/* Who we serve */}
// //           <div style={{ marginTop: 64, textAlign: 'center' }}>
// //             <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 22, color: C.dark, marginBottom: 32 }}>Who We Serve</h3>
// //             <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
// //               {[
// //                 { icon: '🏨', label: 'Hotels' },
// //                 { icon: '🍽️', label: 'Restaurants' },
// //                 { icon: '🏥', label: 'Hospitals' },
// //                 { icon: '👨‍🍳', label: 'Caterers' },
// //                 { icon: '🏪', label: 'Retailers' },
// //               ].map(s => (
// //                 <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
// //                   <div style={{ width: 56, height: 56, background: '#fff', border: `1.5px solid ${C.border}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{s.icon}</div>
// //                   <span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{s.label}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ===== PRODUCTS SHOWCASE ===== */}
// //       <section id="products" style={{ padding: '96px 5%', background: C.greenPale }}>
// //         <div style={{ maxWidth: 1100, margin: '0 auto' }}>
// //           <div style={{ textAlign: 'center', marginBottom: 48 }}>
// //             <div style={{ display: 'inline-block', background: '#fff', color: C.green, borderRadius: 50, padding: '6px 18px', fontSize: 13, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 16 }}>Our Catalogue</div>
// //             <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px,4vw,42px)', color: C.dark, margin: '0 0 12px', letterSpacing: '-0.5px' }}>What We Deliver</h2>
// //             <p style={{ color: C.muted, fontSize: 17 }}>Fresh, seasonal, and always sourced with care</p>
// //           </div>
// //           <div className="cat-scroll" style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 16, scrollbarWidth: 'none' }}>
// //             {categories.map((cat, i) => (
// //               <div key={i} className="cat-card" style={{ minWidth: 220, borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 4px 24px rgba(45,106,79,0.08)', cursor: 'pointer', flexShrink: 0 }}>
// //                 <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
// //                   <img src={cat.img} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
// //                   <div style={{ position: 'absolute', bottom: 10, left: 10, background: 'rgba(45,106,79,0.85)', color: '#fff', borderRadius: 20, padding: '3px 12px', fontSize: 11, fontWeight: 600 }}>{cat.count}</div>
// //                 </div>
// //                 <div style={{ padding: '16px 18px' }}>
// //                   <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark }}>{cat.label}</div>
// //                   <div style={{ color: C.green, fontSize: 13, fontWeight: 600, marginTop: 4 }}>Shop now →</div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ===== STATS BAR ===== */}
// //       <section ref={statsRef} style={{ background: `linear-gradient(135deg, ${C.green} 0%, #1a3d2b 100%)`, padding: '56px 5%' }}>
// //         <div className="stats-grid" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
// //           {[
// //             { icon: '🌾', value: '50+', label: 'Partner Farmers' },
// //             { icon: '📦', value: '200+', label: 'Products Available' },
// //             { icon: '🏪', value: '100+', label: 'Business Partners' },
// //             { icon: '🚚', value: 'Same Day', label: 'Delivery Promise' },
// //           ].map((s, i) => (
// //             <div key={i} style={{ textAlign: 'center', padding: '8px' }}>
// //               <div style={{ fontSize: 36, marginBottom: 8 }}>{s.icon}</div>
// //               <div className={statsAnimated ? 'stat-count' : ''} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(24px,3vw,36px)', color: '#fff', letterSpacing: '-0.5px' }}>{s.value}</div>
// //               <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 500, marginTop: 4 }}>{s.label}</div>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ===== MISSION / FARMER STORY ===== */}
// //       <section style={{ padding: '96px 5%', background: '#fff' }}>
// //         <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 64, alignItems: 'center' }} className="mission-split">
// //           <div style={{ flex: '0 0 auto', width: '44%', minWidth: 280 }}>
// //             <div style={{ borderRadius: 24, overflow: 'hidden', position: 'relative', boxShadow: '0 20px 60px rgba(45,106,79,0.2)' }}>
// //               <img src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=700" alt="Farmer" style={{ width: '100%', display: 'block', aspectRatio: '4/5', objectFit: 'cover' }} />
// //               <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, background: 'rgba(45,106,79,0.92)', borderRadius: 14, padding: '16px 20px', backdropFilter: 'blur(8px)' }}>
// //                 <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff' }}>Direct Farm Partnership</div>
// //                 <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 }}>50+ farmers across Karnataka & Maharashtra</div>
// //               </div>
// //             </div>
// //           </div>
// //           <div style={{ flex: 1 }}>
// //             <div style={{ display: 'inline-block', background: C.greenPale, color: C.green, borderRadius: 50, padding: '6px 18px', fontSize: 13, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 20 }}>Our Story</div>
// //             <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(26px,3.5vw,40px)', color: C.dark, margin: '0 0 20px', letterSpacing: '-0.5px', lineHeight: 1.15 }}>Straight From<br />the Source</h2>
// //             <p style={{ color: C.muted, lineHeight: 1.8, fontSize: 16, marginBottom: 32 }}>Every product we deliver is sourced directly from local farmers. No middlemen. No cold storage delays. Just fresh, honest produce — the way nature intended. We built FarmDirect because we believe businesses deserve better quality at fairer prices.</p>
// //             <div style={{ background: C.greenPale, borderRadius: 16, padding: '24px', border: `1px solid ${C.border}` }}>
// //               <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 16 }}>Our Promise</div>
// //               {['Direct from farmer, zero middlemen', 'No preservatives, no cold storage', 'Minimum 5kg orders, maximum flexibility', 'Reliable same-day/next-day delivery'].map(p => (
// //                 <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, color: C.dark, fontSize: 14, fontWeight: 500 }}>
// //                   <span style={{ color: C.green, fontSize: 18 }}>✅</span> {p}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ===== TESTIMONIALS ===== */}
// //       <section style={{ padding: '96px 5%', background: C.greenPale }}>
// //         <div style={{ maxWidth: 1100, margin: '0 auto' }}>
// //           <div style={{ textAlign: 'center', marginBottom: 56 }}>
// //             <div style={{ display: 'inline-block', background: '#fff', color: C.green, borderRadius: 50, padding: '6px 18px', fontSize: 13, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 16 }}>Testimonials</div>
// //             <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px,4vw,42px)', color: C.dark, margin: 0, letterSpacing: '-0.5px' }}>What Our Partners Say</h2>
// //           </div>
// //           <div className="test-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
// //             {testimonials.map((t, i) => (
// //               <div key={i} className="testimonial-card" style={{ background: '#fff', borderRadius: 20, padding: '32px 28px', boxShadow: '0 4px 24px rgba(45,106,79,0.08)', border: `1px solid ${C.border}` }}>
// //                 <div style={{ color: C.gold, fontSize: 24, marginBottom: 16 }}>★★★★★</div>
// //                 <p style={{ color: C.dark, lineHeight: 1.75, fontSize: 15, margin: '0 0 24px', fontStyle: 'italic' }}>"{t.text}"</p>
// //                 <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
// //                   <div style={{ width: 44, height: 44, background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18 }}>{t.initial}</div>
// //                   <div>
// //                     <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: C.dark }}>{t.name}</div>
// //                     <div style={{ fontSize: 12, color: C.muted }}>{t.biz}</div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* ===== CTA BANNER ===== */}
// //       <section style={{ padding: '96px 5%', background: `linear-gradient(135deg, ${C.green} 0%, #1a5c3a 50%, #2D6A4F 100%)`, position: 'relative', overflow: 'hidden' }}>
// //         <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, background: 'rgba(82,183,136,0.1)', borderRadius: '50%' }} />
// //         <div style={{ position: 'absolute', bottom: -80, left: -40, width: 250, height: 250, background: 'rgba(244,162,40,0.08)', borderRadius: '50%' }} />
// //         <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
// //           <div style={{ fontSize: 48, marginBottom: 16 }}>🌾</div>
// //           <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(26px,4vw,44px)', color: '#fff', margin: '0 0 16px', letterSpacing: '-0.5px' }}>Ready to Get the Freshest Produce Delivered?</h2>
// //           <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>Join 100+ businesses already saving time and money with FarmDirect.</p>
// //           <button className="cta-btn" onClick={() => navigate('/login')} style={{
// //             background: C.gold, color: C.dark, border: 'none', borderRadius: 14,
// //             padding: '16px 44px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
// //             fontSize: 18, cursor: 'pointer',
// //           }}>Join as a Partner →</button>
// //         </div>
// //       </section>

// //       {/* ===== FOOTER ===== */}
// //       <footer id="contact" style={{ background: C.dark, color: 'rgba(255,255,255,0.7)', padding: '64px 5% 32px' }}>
// //         <div style={{ maxWidth: 1100, margin: '0 auto' }}>
// //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 48 }}>
// //             <div>
// //               <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
// //                 <div style={{ width: 36, height: 36, background: C.green, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🌿</div>
// //                 <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: '#fff' }}>FarmDirect</div>
// //               </div>
// //               <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 0 }}>From the Farm. To Your Door. Connecting local farmers to businesses across India.</p>
// //             </div>
// //             <div>
// //               <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 16 }}>Quick Links</div>
// //               {['Home', 'How It Works', 'Products', 'Partner Login'].map(l => (
// //                 <div key={l} style={{ marginBottom: 10 }}><a href="#" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s' }}>{l}</a></div>
// //               ))}
// //             </div>
// //             <div>
// //               <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 16 }}>Contact Us</div>
// //               <div style={{ fontSize: 14, marginBottom: 10 }}>📞 +91 98765 43210</div>
// //               <div style={{ fontSize: 14, marginBottom: 10 }}>✉️ hello@farmdirect.in</div>
// //               <div style={{ fontSize: 14, marginBottom: 10 }}>📍 Bengaluru, Karnataka</div>
// //             </div>
// //             <div>
// //               <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 16 }}>Our Products</div>
// //               {['Fresh Vegetables', 'Seasonal Fruits', 'Dry Fruits & Nuts', 'Mushrooms', 'Leafy Greens'].map(p => (
// //                 <div key={p} style={{ marginBottom: 10, fontSize: 14 }}>{p}</div>
// //               ))}
// //             </div>
// //           </div>
// //           <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, textAlign: 'center', fontSize: 13 }}>
// //             © 2025 FarmDirect. All rights reserved. Made with ❤️ for Indian farmers and businesses.
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// import React, { useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const C = {
//   cream: '#F7F2E8', deepGreen: '#1B4332', leafGreen: '#40916C',
//   gold: '#F4A228', brown: '#6B4226', wheat: '#D4A017',
//   dark: '#1C1C1C', muted: '#6B7280', altBg: '#EEF6F0',
//   white: '#FFFFFF', nearBlack: '#111827',
// };

// const demoProducts = [
//   { name:'Tomato', category:'vegetables', price:40, emoji:'🍅', img:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80' },
//   { name:'Potato', category:'vegetables', price:25, emoji:'🥔', img:'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80' },
//   { name:'Onion', category:'vegetables', price:30, emoji:'🧅', img:'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80' },
//   { name:'Carrot', category:'vegetables', price:45, emoji:'🥕', img:'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80' },
//   { name:'Spinach', category:'leafy', price:30, emoji:'🥬', img:'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80' },
//   { name:'Mango', category:'fruits', price:90, emoji:'🥭', seasonal:true, img:'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&q=80' },
//   { name:'Cashew (Kaju)', category:'dry_fruits', price:800, emoji:'🥜', img:'https://images.unsplash.com/photo-1604515585599-d9cf13f0aa4e?w=400&q=80' },
//   { name:'Button Mushroom', category:'mushrooms', price:200, emoji:'🍄', img:'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=400&q=80' },
//   { name:'Bhindi (Okra)', category:'vegetables', price:60, emoji:'🫑', img:'https://images.unsplash.com/photo-1629907961025-ee7e3d6ce5d3?w=400&q=80' },
//   { name:'Apple', category:'fruits', price:120, emoji:'🍎', img:'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80' },
//   { name:'Almond (Badam)', category:'dry_fruits', price:700, emoji:'🫘', img:'https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=400&q=80' },
//   { name:'Banana', category:'fruits', price:50, emoji:'🍌', img:'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80' },
// ];

// const CSS_INJECT = `
//   @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');

//   * { box-sizing: border-box; margin: 0; padding: 0; }

//   @keyframes floatGentle {
//     0%,100% { transform: translateY(0px) rotate(-3deg); }
//     50%      { transform: translateY(-14px) rotate(3deg); }
//   }
//   @keyframes tickerScroll {
//     0%   { transform: translateX(0); }
//     100% { transform: translateX(-50%); }
//   }
//   @keyframes fadeInUp {
//     from { opacity:0; transform:translateY(32px); }
//     to   { opacity:1; transform:translateY(0); }
//   }
//   @keyframes countUp {
//     from { opacity:0; transform:scale(0.7); }
//     to   { opacity:1; transform:scale(1); }
//   }
//   @keyframes heroSlide {
//     0%   { opacity:0; transform:translateX(30px); }
//     100% { opacity:1; transform:translateX(0); }
//   }
//   @keyframes slideDown {
//     from { opacity:0; transform:translateY(-12px); }
//     to   { opacity:1; transform:translateY(0); }
//   }

//   .fd-hero-img { animation: heroSlide 0.9s ease forwards; }
//   .fd-float { animation: floatGentle 5s ease-in-out infinite; }
//   .fd-float:nth-child(2) { animation-duration:4s; animation-delay:0.5s; }
//   .fd-float:nth-child(3) { animation-duration:6s; animation-delay:1s; }
//   .fd-float:nth-child(4) { animation-duration:4.5s; animation-delay:1.5s; }
//   .fd-float:nth-child(5) { animation-duration:5.5s; animation-delay:2s; }

//   .fd-ticker-wrap { overflow:hidden; white-space:nowrap; }
//   .fd-ticker-inner { display:inline-block; animation: tickerScroll 28s linear infinite; }

//   .fd-nav-link { color:inherit; text-decoration:none; font-size:14px; font-weight:500; font-family:'Inter',sans-serif; transition:opacity 0.2s; }
//   .fd-nav-link:hover { opacity:0.65; }

//   .fd-prod-card { background:#fff; border-radius:16px; overflow:hidden; border:1px solid #F0F0F0; box-shadow:0 2px 12px rgba(0,0,0,0.04); transition:transform 0.2s ease, box-shadow 0.2s ease; cursor:pointer; }
//   .fd-prod-card:hover { transform:translateY(-5px); box-shadow:0 12px 36px rgba(0,0,0,0.10); }

//   .fd-pill { border-radius:99px; padding:8px 20px; font-family:'Inter',sans-serif; font-size:13px; font-weight:600; cursor:pointer; border:1.5px solid #E5E7EB; transition:all 0.18s ease; }
//   .fd-pill-active { background:#1B4332 !important; color:#fff !important; border-color:#1B4332 !important; }

//   .fd-btn-gold { background:#F4A228; color:#1C1C1C; border:none; border-radius:6px; padding:16px 32px; font-family:'Inter',sans-serif; font-weight:700; font-size:16px; cursor:pointer; transition:all 0.2s; }
//   .fd-btn-gold:hover { background:#E8940F; transform:translateY(-2px); box-shadow:0 6px 20px rgba(244,162,40,0.4); }
//   .fd-btn-outline-dark { background:transparent; color:#1B4332; border:2px solid #1B4332; border-radius:6px; padding:16px 32px; font-family:'Inter',sans-serif; font-weight:600; font-size:16px; cursor:pointer; transition:all 0.2s; }
//   .fd-btn-outline-dark:hover { background:#1B4332; color:#fff; }
//   .fd-btn-outline-white { background:transparent; color:#fff; border:2px solid #fff; border-radius:6px; padding:14px 28px; font-family:'Inter',sans-serif; font-weight:600; font-size:15px; cursor:pointer; transition:all 0.2s; }
//   .fd-btn-outline-white:hover { background:#fff; color:#1B4332; }

//   .fd-test-card { background:#fff; border-radius:20px; padding:32px; border-left:4px solid #40916C; box-shadow:0 4px 20px rgba(0,0,0,0.06); position:relative; overflow:hidden; transition:transform 0.2s; }
//   .fd-test-card:hover { transform:translateY(-4px); }

//   .fd-reveal { opacity:0; transform:translateY(32px); transition:opacity 0.65s ease, transform 0.65s ease; }
//   .fd-reveal.visible { opacity:1; transform:translateY(0); }
//   .fd-reveal-d1 { transition-delay:0.1s; }
//   .fd-reveal-d2 { transition-delay:0.2s; }
//   .fd-reveal-d3 { transition-delay:0.3s; }

//   .fd-mobile-menu { animation: slideDown 0.2s ease forwards; }

//   .fd-hero-slide { position:absolute; inset:0; transition:opacity 0.8s ease; }

//   @media (max-width:768px) {
//     .fd-hero-layout { flex-direction:column !important; min-height:auto !important; padding-top:80px !important; }
//     .fd-hero-left { width:100% !important; padding:40px 24px 24px !important; }
//     .fd-hero-right { width:100% !important; height:300px !important; border-radius:0 !important; }
//     .fd-hero-title { font-size:36px !important; }
//     .fd-hero-btns { flex-direction:column !important; }
//     .fd-how-grid { grid-template-columns:1fr !important; }
//     .fd-story-layout { flex-direction:column !important; }
//     .fd-story-img-wrap { width:100% !important; height:280px !important; min-height:unset !important; }
//     .fd-prod-grid { grid-template-columns:repeat(2,1fr) !important; }
//     .fd-stats-grid { grid-template-columns:repeat(2,1fr) !important; gap:0 !important; }
//     .fd-stats-divider { display:none !important; }
//     .fd-test-grid { grid-template-columns:1fr !important; }
//     .fd-footer-grid { grid-template-columns:1fr !important; gap:32px !important; }
//     .fd-section-pad { padding:60px 24px !important; }
//     .fd-cta-btns { flex-direction:column !important; align-items:center !important; }
//     .fd-nav-center { display:none !important; }
//     .fd-hamburger { display:block !important; }
//     .fd-hero-float { display:none !important; }
//   }
// `;

// export default function LandingPage() {
//   const navigate = useNavigate();
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [activeCat, setActiveCat] = useState('all');
//   const [heroImg, setHeroImg] = useState(0);
//   const statsRef = useRef(null);
//   const [statsCounted, setStatsCounted] = useState(false);
//   const [statVals, setStatVals] = useState([0, 0, 0]);

//   const heroImages = [
//     'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=80',
//     'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&q=80',
//     'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=900&q=80',
//     'https://images.unsplash.com/photo-1593351415075-3bac9f45c877?w=900&q=80',
//   ];

//   // Inject CSS
//   useEffect(() => {
//     const el = document.createElement('style');
//     el.textContent = CSS_INJECT;
//     document.head.appendChild(el);
//     document.documentElement.style.scrollBehavior = 'smooth';
//     return () => { document.head.removeChild(el); };
//   }, []);

//   // Scroll handler
//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 80);
//     window.addEventListener('scroll', fn);
//     return () => window.removeEventListener('scroll', fn);
//   }, []);

//   // Hero slideshow
//   useEffect(() => {
//     const t = setInterval(() => setHeroImg(i => (i + 1) % heroImages.length), 4000);
//     return () => clearInterval(t);
//   }, []);

//   // Reveal observer
//   useEffect(() => {
//     const obs = new IntersectionObserver(entries => {
//       entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
//     }, { threshold: 0.1 });
//     document.querySelectorAll('.fd-reveal').forEach(el => obs.observe(el));
//     return () => obs.disconnect();
//   }, []);

//   // Stats counter
//   useEffect(() => {
//     const obs = new IntersectionObserver(entries => {
//       if (entries[0].isIntersecting && !statsCounted) {
//         setStatsCounted(true);
//         const targets = [50, 28, 1200];
//         const duration = 1500;
//         const start = performance.now();
//         const tick = (now) => {
//           const p = Math.min((now - start) / duration, 1);
//           const ease = 1 - Math.pow(1 - p, 3);
//           setStatVals(targets.map(t => Math.round(t * ease)));
//           if (p < 1) requestAnimationFrame(tick);
//         };
//         requestAnimationFrame(tick);
//       }
//     }, { threshold: 0.5 });
//     if (statsRef.current) obs.observe(statsRef.current);
//     return () => obs.disconnect();
//   }, [statsCounted]);

//   const filteredProducts = activeCat === 'all'
//     ? demoProducts
//     : demoProducts.filter(p => p.category === activeCat);

//   const cats = [
//     { key:'all', label:'All' },
//     { key:'vegetables', label:'Vegetables' },
//     { key:'fruits', label:'Fruits' },
//     { key:'dry_fruits', label:'Dry Fruits' },
//     { key:'mushrooms', label:'Mushrooms' },
//     { key:'leafy', label:'Leafy Greens' },
//   ];

//   return (
//     <div style={{ fontFamily:"'Inter',sans-serif", background:C.cream, overflowX:'hidden' }}>

//       {/* ── NAVBAR ── */}
//       <nav style={{
//         position:'fixed', top:0, left:0, right:0, zIndex:1000, height:68,
//         display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 5%',
//         background: scrolled ? C.cream : 'transparent',
//         boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
//         transition:'all 0.3s ease',
//       }}>
//         {/* Logo */}
//         <div style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }} onClick={() => window.scrollTo(0,0)}>
//           <div style={{ width:38, height:38, background:C.deepGreen, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🌾</div>
//           <div>
//             <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:20, color: scrolled ? C.dark : '#fff', letterSpacing:'-0.3px', lineHeight:1.1 }}>FarmDirect</div>
//             <div style={{ fontSize:9, color: scrolled ? C.muted : 'rgba(255,255,255,0.65)', letterSpacing:'1.5px', fontWeight:600, textTransform:'uppercase' }}>Farm to Your Store</div>
//           </div>
//         </div>

//         {/* Center nav */}
//         <div className="fd-nav-center" style={{ display:'flex', gap:36, alignItems:'center' }}>
//           {[['#how-it-works','How It Works'],['#products','Our Products'],['#story','Our Story'],['#contact','Contact']].map(([href, label]) => (
//             <a key={label} href={href} className="fd-nav-link" style={{ color: scrolled ? C.dark : 'rgba(255,255,255,0.9)' }}>{label}</a>
//           ))}
//         </div>

//         {/* Right buttons */}
//         <div style={{ display:'flex', gap:10, alignItems:'center' }}>
//           <button className="fd-hamburger" onClick={() => setMobileOpen(!mobileOpen)}
//             style={{ display:'none', background:'none', border:'none', cursor:'pointer', fontSize:24, color: scrolled ? C.dark : '#fff' }}>☰</button>
//           <button onClick={() => navigate('/login')} style={{
//             background:'transparent', color: scrolled ? C.deepGreen : '#fff',
//             border:`2px solid ${scrolled ? C.deepGreen : '#fff'}`, borderRadius:6,
//             padding:'9px 18px', fontFamily:"'Inter',sans-serif", fontWeight:600, fontSize:13, cursor:'pointer', transition:'all 0.2s',
//           }}>Partner Login</button>
//           <button className="fd-btn-gold" onClick={() => navigate('/login')} style={{ padding:'9px 20px', fontSize:14, borderRadius:6 }}>Get Started →</button>
//         </div>
//       </nav>

//       {/* Mobile menu */}
//       {mobileOpen && (
//         <div className="fd-mobile-menu" style={{ position:'fixed', top:68, left:0, right:0, zIndex:999, background:C.cream, padding:'20px 5%', boxShadow:'0 8px 30px rgba(0,0,0,0.1)', display:'flex', flexDirection:'column', gap:0 }}>
//           {[['#how-it-works','How It Works'],['#products','Our Products'],['#story','Our Story'],['#contact','Contact']].map(([href, label]) => (
//             <a key={label} href={href} onClick={() => setMobileOpen(false)}
//               style={{ color:C.dark, textDecoration:'none', fontSize:16, fontWeight:600, padding:'14px 0', borderBottom:`1px solid rgba(0,0,0,0.06)`, fontFamily:"'Inter',sans-serif" }}>{label}</a>
//           ))}
//           <button className="fd-btn-gold" onClick={() => navigate('/login')} style={{ marginTop:16, width:'100%' }}>Become a Partner →</button>
//         </div>
//       )}

//       {/* ── HERO ── */}
//       <section id="home" style={{ minHeight:'100vh', display:'flex', background:C.cream, position:'relative', overflow:'hidden' }} className="fd-hero-layout">
//         {/* LEFT */}
//         <div className="fd-hero-left" style={{ width:'55%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'120px 5% 80px 7%', position:'relative', zIndex:2 }}>
//           <div className="fd-reveal" style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:24 }}>
//             <span style={{ width:8, height:8, background:C.leafGreen, borderRadius:'50%', display:'inline-block' }}></span>
//             <span style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase' }}>🌱 Straight from Indian Farms</span>
//           </div>

//           <h1 className="fd-reveal fd-reveal-d1 fd-hero-title" style={{
//             fontFamily:"'Playfair Display',Georgia,serif", fontWeight:900,
//             fontSize:'clamp(38px,5vw,66px)', color:C.dark, lineHeight:1.08,
//             letterSpacing:'-1px', marginBottom:20,
//           }}>
//             Fresh from the<br />
//             <span style={{ color:C.deepGreen }}>Field. Straight</span><br />
//             to Your Store.
//           </h1>

//           <p className="fd-reveal fd-reveal-d2" style={{ fontFamily:"'Inter',sans-serif", fontSize:18, color:C.muted, lineHeight:1.7, maxWidth:480, marginBottom:36 }}>
//             We source vegetables, fruits, and dry fruits <strong style={{ color:C.dark }}>directly from Indian farmers</strong> and deliver them to your restaurant, hospital, or kirana store. No middlemen. Just freshness.
//           </p>

//           <div className="fd-reveal fd-reveal-d3 fd-hero-btns" style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:20 }}>
//             <button className="fd-btn-gold" onClick={() => navigate('/login')}>Become a Partner →</button>
//             <button className="fd-btn-outline-dark" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior:'smooth' })}>See How It Works</button>
//           </div>

//           <div className="fd-reveal" style={{ fontFamily:"'Inter',sans-serif", fontSize:13, color:C.muted, display:'flex', gap:16, flexWrap:'wrap' }}>
//             {['✓ 50+ Farmers','✓ 28 Cities','✓ Same-Day Delivery','✓ Pay on Delivery'].map(t => (
//               <span key={t} style={{ color:C.leafGreen, fontWeight:600 }}>{t}</span>
//             ))}
//           </div>

//           {/* Misfit-style press bar */}
//           <div className="fd-reveal" style={{ marginTop:40, display:'flex', alignItems:'center', gap:20, flexWrap:'wrap' }}>
//             <span style={{ fontSize:11, color:C.muted, fontWeight:600, textTransform:'uppercase', letterSpacing:'1px' }}>Trusted by</span>
//             {['🍽️ Restaurants','🏥 Hospitals','🏪 Kirana Stores','🏨 Hotels'].map(b => (
//               <span key={b} style={{ fontSize:13, fontWeight:700, color:C.brown, fontFamily:"'Inter',sans-serif" }}>{b}</span>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT — Image Slideshow */}
//         <div className="fd-hero-right" style={{ width:'45%', position:'relative', overflow:'hidden', borderRadius:'24px 0 0 24px', minHeight:'100vh' }}>
//           {heroImages.map((img, i) => (
//             <div key={i} className="fd-hero-slide" style={{ opacity: i === heroImg ? 1 : 0, zIndex: i === heroImg ? 1 : 0 }}>
//               <img src={img} alt="Indian farm" loading={i===0?'eager':'lazy'}
//                 style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
//                 onError={e => { e.target.style.display='none'; }} />
//             </div>
//           ))}
//           {/* Green tint overlay */}
//           <div style={{ position:'absolute', inset:0, background:'rgba(27,67,50,0.08)', zIndex:2, pointerEvents:'none' }} />

//           {/* Slide dots */}
//           <div style={{ position:'absolute', bottom:24, left:'50%', transform:'translateX(-50%)', display:'flex', gap:8, zIndex:3 }}>
//             {heroImages.map((_, i) => (
//               <button key={i} onClick={() => setHeroImg(i)} style={{ width: i===heroImg ? 24 : 8, height:8, borderRadius:4, background: i===heroImg ? C.gold : 'rgba(255,255,255,0.5)', border:'none', cursor:'pointer', transition:'all 0.3s', padding:0 }} />
//             ))}
//           </div>

//          // {/* Floating veggies
//           <div className="fd-hero-float" style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:4 }}>
//             {[
//               { e:'🥕', top:'12%', left:'8%' },
//               { e:'🍅', bottom:'30%', right:'6%' },
//               { e:'🥦', top:'35%', right:'10%' },
//               { e:'🌽', top:'60%', left:'6%' },
//               { e:'🧅', bottom:'12%', right:'20%' },
//             ].map((v, i) => (
//               <div key={i} className="fd-float" style={{ position:'absolute', fontSize:36, ...v, e:undefined, filter:'drop-shadow(0 4px 8px rgba(0,0,0,0.25))', opacity:0.85 }}>{v.e}</div>
//             ))}
//           </div> */}

//           {/* Live badge */}
//           <div style={{ position:'absolute', top:24, left:20, zIndex:5, background:'rgba(27,67,50,0.92)', color:'#fff', borderRadius:12, padding:'10px 18px', backdropFilter:'blur(8px)' }}>
//             <div style={{ fontSize:12, fontWeight:700, fontFamily:"'Inter',sans-serif" }}>🌾 Direct Farm Partnership</div>
//             <div style={{ fontSize:11, color:'rgba(255,255,255,0.75)', marginTop:2 }}>50+ farmers across India</div>
//           </div>
//         </div>

//         {/* Scroll arrow */}
//         <div style={{ position:'absolute', bottom:28, left:'27%', transform:'translateX(-50%)', fontSize:22, color:C.deepGreen, opacity:0.4, animation:'floatGentle 2s ease-in-out infinite', zIndex:3 }}>↓</div>
//       </section>

//       {/* ── TICKER BAR ── */}
//       <div style={{ background:C.deepGreen, padding:'14px 0', overflow:'hidden' }}>
//         <div className="fd-ticker-wrap">
//           <div className="fd-ticker-inner" style={{ color:C.cream, fontFamily:"'Inter',sans-serif", fontSize:12, fontWeight:700, letterSpacing:'1.2px', textTransform:'uppercase', whiteSpace:'nowrap' }}>
//             {/* Duplicated for seamless loop */}
//             {'🌾 Direct from Farmers · 🥕 100% Fresh Produce · 🚚 Same-Day Delivery · 🏪 Trusted by 100+ Stores · 🧅 No Cold Storage · 🍅 Zero Middlemen · 💰 Best Wholesale Prices · 📦 Min Order 5kg · 🤝 Pay When You\'re Happy · '.repeat(3)}
//           </div>
//         </div>
//       </div>

//       {/* ── HOW IT WORKS ── */}
//       <section id="how-it-works" style={{ background:C.white, padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:1100, margin:'0 auto' }}>
//           <div className="fd-reveal" style={{ textAlign:'center', marginBottom:64 }}>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>THE PROCESS</div>
//             <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(28px,4vw,44px)', color:C.dark, marginBottom:14, letterSpacing:'-0.5px' }}>Simpler than going to the mandi</h2>
//             <p style={{ fontFamily:"'Inter',sans-serif", fontSize:17, color:C.muted, maxWidth:520, margin:'0 auto', lineHeight:1.6 }}>Three steps. That's all it takes to get farm-fresh produce at your door.</p>
//           </div>

//           <div className="fd-how-grid" style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr auto 1fr', gap:0, alignItems:'start' }}>
//             {[
//               { n:'01', icon:'🤝', title:'We Come to You', desc:'Our team personally visits your store or restaurant. We understand your needs and set you up — no forms, no paperwork, no hassle.' },
//               { n:'02', icon:'📱', title:'You Place Your Order', desc:'Log into your FarmDirect account and browse fresh produce. Select quantities from 5kg to 100kg and confirm in seconds.' },
//               { n:'03', icon:'🚛', title:'We Deliver Fresh', desc:'Your order is packed fresh from the farm and delivered to your doorstep — same day or next morning. Every single time.' },
//             ].map((s, i) => (
//               <React.Fragment key={i}>
//                 <div className="fd-reveal" style={{ transition:`opacity 0.65s ease ${i*0.15}s, transform 0.65s ease ${i*0.15}s`, background:C.cream, borderRadius:20, padding:'36px 32px', position:'relative', overflow:'hidden' }}>
//                   <div style={{ position:'absolute', top:12, right:16, fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:64, color:C.leafGreen, opacity:0.1, lineHeight:1 }}>{s.n}</div>
//                   <div style={{ fontSize:44, marginBottom:20 }}>{s.icon}</div>
//                   <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:22, color:C.dark, marginBottom:12 }}>{s.title}</h3>
//                   <p style={{ fontFamily:"'Inter',sans-serif", fontSize:15, color:C.muted, lineHeight:1.7 }}>{s.desc}</p>
//                 </div>
//                 {i < 2 && <div style={{ display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, color:C.leafGreen, opacity:0.4, padding:'0 8px', marginTop:60 }}>→</div>}
//               </React.Fragment>
//             ))}
//           </div>

//           {/* Who we serve */}
//           <div className="fd-reveal" style={{ marginTop:72, textAlign:'center' }}>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:28 }}>WHO WE SERVE</div>
//             <div style={{ display:'flex', justifyContent:'center', gap:24, flexWrap:'wrap' }}>
//               {[
//                 { icon:'🍽️', label:'Restaurants', sub:'Daily fresh supply' },
//                 { icon:'🏥', label:'Hospitals', sub:'Bulk orders' },
//                 { icon:'🏪', label:'Kirana Stores', sub:'Wholesale pricing' },
//                 { icon:'🏨', label:'Hotels', sub:'Premium quality' },
//                 { icon:'👨‍🍳', label:'Caterers', sub:'Event orders' },
//                 { icon:'🏫', label:'Canteens', sub:'Institutional supply' },
//               ].map(s => (
//                 <div key={s.label} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8, padding:'20px 16px', borderRadius:16, background:C.cream, minWidth:110, border:`1px solid rgba(0,0,0,0.05)` }}>
//                   <div style={{ fontSize:32 }}>{s.icon}</div>
//                   <div style={{ fontFamily:"'Inter',sans-serif", fontWeight:700, fontSize:13, color:C.dark }}>{s.label}</div>
//                   <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, color:C.muted }}>{s.sub}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── WHY CONNECT WITH US / FARMER PROBLEM ── */}
//       <section style={{ background:'#FFF8F0', padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:1100, margin:'0 auto' }}>
//           <div className="fd-reveal" style={{ textAlign:'center', marginBottom:56 }}>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>THE REAL PROBLEM</div>
//             <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(28px,4vw,44px)', color:C.dark, marginBottom:14 }}>Why the current system fails everyone</h2>
//             <p style={{ fontFamily:"'Inter',sans-serif", fontSize:17, color:C.muted, maxWidth:560, margin:'0 auto', lineHeight:1.6 }}>Retailers pay more. Farmers earn less. The middleman takes everything in between.</p>
//           </div>

//           <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24 }}>
//             {[
//               { icon:'😔', who:'The Farmer Loses', color:'#FEE2E2', iconBg:'#EF4444', desc:'A farmer sells tomatoes at ₹8/kg to a local agent. By the time it reaches your store, you pay ₹40/kg. The farmer barely covers costs. With FarmDirect, farmers get 30–40% more per kg — directly.' },
//               { icon:'🏪', who:'The Store Pays More', color:'#FEF3C7', iconBg:'#F59E0B', desc:'You currently buy from a vendor who bought from a wholesaler who bought from a mandi agent. Every hand that touches it adds a margin. You absorb all of it. We cut every single step.' },
//               { icon:'🥬', who:'The Produce Suffers', color:'#DCFCE7', iconBg:'#22C55E', desc:'Vegetables pass through 3–4 cold storage cycles before reaching you. Every day in cold storage reduces freshness. Our produce travels farm-to-door in under 24 hours — always.' },
//             ].map(c => (
//               <div key={c.who} className="fd-reveal" style={{ background:c.color, borderRadius:20, padding:'28px' }}>
//                 <div style={{ width:52, height:52, background:c.iconBg, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, marginBottom:16 }}>{c.icon}</div>
//                 <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:20, color:C.dark, marginBottom:10 }}>{c.who}</h3>
//                 <p style={{ fontFamily:"'Inter',sans-serif", fontSize:14, color:'#374151', lineHeight:1.75 }}>{c.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── FARMER STORY (SPLIT) ── */}
//       <section id="story" style={{ background:C.altBg, padding:'96px 7%' }} className="fd-section-pad">
//         <div className="fd-story-layout" style={{ maxWidth:1100, margin:'0 auto', display:'flex', gap:72, alignItems:'center' }}>
//           {/* Left images */}
//           <div className="fd-story-img-wrap" style={{ flex:'0 0 auto', width:'46%', position:'relative', minHeight:500 }}>
//             <div className="fd-reveal" style={{ borderRadius:20, overflow:'hidden', width:'75%', boxShadow:'0 20px 60px rgba(0,0,0,0.15)', position:'relative', zIndex:1 }}>
//               <img src="https://images.unsplash.com/photo-1593351415075-3bac9f45c877?w=700&q=80" alt="Indian farmer"
//                 loading="lazy" style={{ width:'100%', display:'block', aspectRatio:'3/4', objectFit:'cover' }}
//                 onError={e => e.target.style.display='none'} />
//             </div>
//             <div className="fd-reveal fd-reveal-d2" style={{ position:'absolute', bottom:-20, right:0, width:'48%', zIndex:2, borderRadius:16, overflow:'hidden', border:'4px solid #fff', boxShadow:'0 12px 40px rgba(0,0,0,0.12)' }}>
//               <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80" alt="fresh vegetables"
//                 loading="lazy" style={{ width:'100%', display:'block', aspectRatio:'1', objectFit:'cover' }}
//                 onError={e => e.target.style.display='none'} />
//             </div>
//             <div style={{ position:'absolute', top:16, left:16, zIndex:3, background:C.deepGreen, color:'#fff', borderRadius:12, padding:'10px 16px', fontFamily:"'Inter',sans-serif", fontSize:12, fontWeight:700 }}>🌾 Direct from Indian Farms</div>
//           </div>

//           {/* Right text */}
//           <div style={{ flex:1 }}>
//             <div className="fd-reveal" style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>OUR STORY</div>
//             <h2 className="fd-reveal fd-reveal-d1" style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(28px,3.5vw,44px)', color:C.dark, marginBottom:20, lineHeight:1.12, letterSpacing:'-0.5px' }}>
//               We put the farmer<br />
//               <span style={{ color:C.deepGreen }}>back at the centre.</span>
//             </h2>
//             <p className="fd-reveal fd-reveal-d2" style={{ fontFamily:"'Inter',sans-serif", fontSize:16, color:'#4B5563', lineHeight:1.8, marginBottom:28, maxWidth:480 }}>
//               Every tomato, every almond, every bunch of spinach you receive comes directly from a farmer who grew it with their hands. We visited over 50 farms across the region to build these relationships — so you don't have to trust a cold chain. You trust a person.
//             </p>
//             <div className="fd-reveal fd-reveal-d3" style={{ background:'#fff', borderRadius:16, padding:24, border:`1px solid ${C.border}`, marginBottom:28 }}>
//               <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:16, color:C.dark, marginBottom:14 }}>Our Promise to You</div>
//               {[
//                 'Sourced within 100km of your city',
//                 'No preservatives or artificial ripening',
//                 'Prices set directly with farmers — you save 20–35%',
//                 'Supports 50+ farming families across India',
//                 'Pay only when you receive & are happy',
//               ].map(p => (
//                 <div key={p} style={{ display:'flex', alignItems:'flex-start', gap:10, marginBottom:10, fontFamily:"'Inter',sans-serif", fontSize:14, color:C.dark, fontWeight:500 }}>
//                   <span style={{ color:C.leafGreen, fontSize:16, flexShrink:0, marginTop:1 }}>✓</span> {p}
//                 </div>
//               ))}
//             </div>
//             <a href="#contact" style={{ fontFamily:"'Inter',sans-serif", fontSize:15, fontWeight:700, color:C.leafGreen, textDecoration:'none', borderBottom:`2px solid ${C.leafGreen}`, paddingBottom:2 }}>Learn Our Story →</a>
//           </div>
//         </div>
//       </section>

//       {/* ── "UGLY PRODUCE" / MISFIT SECTION ── */}
//       <section style={{ background:C.white, padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', gap:64, alignItems:'center', flexWrap:'wrap' }}>
//           <div className="fd-reveal" style={{ flex:'0 0 auto', width:'45%', minWidth:280 }}>
//             <div style={{ background:'linear-gradient(135deg, #FFF3E0, #FFF8F0)', borderRadius:24, padding:'48px 40px', textAlign:'center', border:'2px dashed #F4A228', position:'relative', overflow:'hidden' }}>
//               <div style={{ position:'absolute', top:12, right:12, background:C.gold, color:C.dark, borderRadius:8, padding:'4px 10px', fontSize:11, fontWeight:800, fontFamily:"'Inter',sans-serif" }}>UNIQUE TO FARMDIRECT</div>
//               <div style={{ fontSize:72, marginBottom:16, display:'flex', justifyContent:'center', gap:8, flexWrap:'wrap' }}>
//                 {'🍅🥕🧅🥦🍌🥔'.split('').map((e, i) => <span key={i} style={{ filter: i%2===0 ? 'hue-rotate(15deg) saturate(0.8)' : 'none' }}>{e}</span>)}
//               </div>
//               <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:28, color:C.dark, marginBottom:8 }}>Oddly Shaped.<br/>Perfectly Fresh.</div>
//               <div style={{ fontFamily:"'Inter',sans-serif", fontSize:13, color:C.muted, lineHeight:1.6 }}>Same nutrition. Same taste. Half the usual price.</div>
//             </div>
//           </div>
//           <div style={{ flex:1, minWidth:280 }}>
//             <div className="fd-reveal" style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.gold, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>🌾 THE PRODUCE NO ONE WANTED</div>
//             <h2 className="fd-reveal fd-reveal-d1" style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(26px,3vw,40px)', color:C.dark, marginBottom:20, lineHeight:1.15 }}>
//               We take what<br />others leave behind.
//             </h2>
//             <p className="fd-reveal fd-reveal-d2" style={{ fontFamily:"'Inter',sans-serif", fontSize:16, color:'#4B5563', lineHeight:1.8, marginBottom:24 }}>
//               Every year, <strong>30–40% of a farmer's produce</strong> gets rejected by wholesalers — not because it's bad, but because it's the wrong shape, color, or size. A slightly bent carrot. A tomato that's a bit too small. A mango that's perfectly ripe but has a minor blemish.
//             </p>
//             <p className="fd-reveal fd-reveal-d2" style={{ fontFamily:"'Inter',sans-serif", fontSize:16, color:'#4B5563', lineHeight:1.8, marginBottom:28 }}>
//               These farmers suffer. The produce rots. FarmDirect <strong style={{ color:C.deepGreen }}>buys this produce too</strong> — at fair prices — and offers it to you at a discount. You win. The farmer wins. Nothing goes to waste.
//             </p>
//             <div className="fd-reveal fd-reveal-d3" style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
//               {[
//                 { val:'40%', label:'Less food waste' },
//                 { val:'25%', label:'Cheaper for you' },
//                 { val:'30%', label:'More for farmers' },
//               ].map(s => (
//                 <div key={s.val} style={{ background:C.cream, borderRadius:14, padding:'16px 20px', textAlign:'center', flex:1, minWidth:100 }}>
//                   <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:28, color:C.deepGreen }}>{s.val}</div>
//                   <div style={{ fontFamily:"'Inter',sans-serif", fontSize:12, color:C.muted, marginTop:4 }}>{s.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── PRODUCTS SHOWCASE ── */}
//       <section id="products" style={{ background:C.cream, padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:1200, margin:'0 auto' }}>
//           <div className="fd-reveal" style={{ textAlign:'center', marginBottom:48 }}>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>WHAT WE DELIVER</div>
//             <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(28px,4vw,44px)', color:C.dark, marginBottom:12 }}>Farm to your door — every season</h2>
//             <p style={{ fontFamily:"'Inter',sans-serif", fontSize:17, color:C.muted }}>Browse our full range. Order what you need, when you need it.</p>
//           </div>

//           {/* Filter pills */}
//           <div className="fd-reveal" style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap', marginBottom:40 }}>
//             {cats.map(c => (
//               <button key={c.key} className={`fd-pill ${activeCat===c.key?'fd-pill-active':''}`}
//                 onClick={() => setActiveCat(c.key)}
//                 style={{ background: activeCat===c.key ? C.deepGreen : C.white, color: activeCat===c.key ? '#fff' : C.dark }}>
//                 {c.label}
//               </button>
//             ))}
//           </div>

//           {/* Product grid */}
//           <div className="fd-prod-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:20 }}>
//             {filteredProducts.map(p => (
//               <div key={p.name} className="fd-prod-card" onClick={() => navigate('/login')}>
//                 <div style={{ height:180, background:C.altBg, position:'relative', overflow:'hidden' }}>
//                   <img src={p.img} alt={p.name} loading="lazy"
//                     style={{ width:'100%', height:'100%', objectFit:'cover' }}
//                     onError={e => { e.target.style.display='none'; }} />
//                   <div style={{ position:'absolute', top:8, left:8, display:'flex', flexDirection:'column', gap:4 }}>
//                     {p.seasonal && <span style={{ background:C.gold, color:C.dark, borderRadius:6, padding:'3px 8px', fontSize:10, fontWeight:800, fontFamily:"'Inter',sans-serif" }}>🌟 Seasonal</span>}
//                     <span style={{ background:C.deepGreen, color:'#fff', borderRadius:6, padding:'3px 8px', fontSize:10, fontWeight:700, fontFamily:"'Inter',sans-serif" }}>✓ Fresh</span>
//                   </div>
//                 </div>
//                 <div style={{ padding:'14px 16px' }}>
//                   <div style={{ fontFamily:"'Inter',sans-serif", fontSize:10, fontWeight:700, color:C.leafGreen, textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:4 }}>{p.category.replace('_',' ')}</div>
//                   <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:18, color:C.dark, marginBottom:8 }}>{p.name}</div>
//                   <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
//                     <span style={{ fontFamily:"'Inter',sans-serif", fontSize:20, fontWeight:800, color:C.deepGreen }}>₹{p.price}<span style={{ fontSize:12, fontWeight:500, color:C.muted }}>/kg</span></span>
//                     <span style={{ fontFamily:"'Inter',sans-serif", fontSize:11, color:C.muted }}>5kg–100kg</span>
//                   </div>
//                   <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, color:C.muted, fontStyle:'italic' }}>Login to place order →</div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="fd-reveal" style={{ textAlign:'center', marginTop:36 }}>
//             <button className="fd-btn-outline-dark" onClick={() => navigate('/login')} style={{ padding:'14px 32px' }}>Login to See All Products & Order →</button>
//           </div>
//         </div>
//       </section>

//       {/* ── STATS ── */}
//       <section ref={statsRef} style={{ background:C.deepGreen, padding:'80px 7%' }} className="fd-section-pad">
//         <div className="fd-stats-grid" style={{ maxWidth:1000, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1px 1fr 1px 1fr 1px 1fr', gap:0, alignItems:'center' }}>
//           {[
//             { icon:'🌾', val: statVals[0], suffix:'+', label:'Farmers', sub:'Partner network' },
//             null,
//             { icon:'📦', val: statVals[1], suffix:'+', label:'Cities', sub:'Covered' },
//             null,
//             { icon:'🚚', val: statVals[2], suffix:'+', label:'Orders', sub:'Delivered' },
//             null,
//             { icon:'⚡', val:'Same', suffix:'', label:'Day', sub:'Delivery guaranteed' },
//           ].map((s, i) => s === null
//             ? <div key={i} className="fd-stats-divider" style={{ width:1, height:60, background:'rgba(255,255,255,0.12)', justifySelf:'center' }} />
//             : (
//               <div key={i} style={{ textAlign:'center', padding:'16px 8px' }}>
//                 <div style={{ fontSize:36, marginBottom:8 }}>{s.icon}</div>
//                 <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(36px,4vw,56px)', color:C.gold, letterSpacing:'-1px', lineHeight:1 }}>
//                   {s.val}{s.suffix}
//                 </div>
//                 <div style={{ fontFamily:"'Inter',sans-serif", fontSize:15, color:'#fff', fontWeight:600, marginTop:6 }}>{s.label}</div>
//                 <div style={{ fontFamily:"'Inter',sans-serif", fontSize:12, color:'rgba(255,255,255,0.55)', marginTop:2 }}>{s.sub}</div>
//               </div>
//             )
//           )}
//         </div>
//       </section>

//       {/* ── WHERE WE DELIVER ── */}
//       <section style={{ background:C.white, padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', gap:64, alignItems:'center', flexWrap:'wrap' }}>
//           <div style={{ flex:'0 0 auto', width:'44%', minWidth:280 }}>
//             <div className="fd-reveal" style={{ background:C.altBg, borderRadius:24, padding:'32px', border:`2px solid rgba(27,67,50,0.1)` }}>
//               {/* Bihar/Patna map visual */}
//               <div style={{ textAlign:'center', marginBottom:20 }}>
//                 <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:22, color:C.dark, marginBottom:6 }}>📍 Currently Serving</div>
//                 <div style={{ fontFamily:"'Inter',sans-serif", fontSize:13, color:C.muted }}>Patna & surrounding areas, Bihar</div>
//               </div>
//               {/* SVG Map of Bihar */}
//               <svg viewBox="0 0 300 220" style={{ width:'100%', height:'auto' }}>
//                 <rect width="300" height="220" fill="#EEF6F0" rx="16"/>
//                 {/* Bihar shape approximate */}
//                 <path d="M 60 60 L 90 45 L 140 50 L 180 40 L 230 55 L 240 90 L 225 120 L 210 150 L 185 165 L 150 170 L 120 165 L 90 155 L 65 130 L 50 100 Z"
//                   fill="#B7E3C8" stroke="#40916C" strokeWidth="2"/>
//                 {/* Patna marker */}
//                 <circle cx="145" cy="100" r="12" fill="#1B4332"/>
//                 <circle cx="145" cy="100" r="6" fill="#F4A228"/>
//                 <circle cx="145" cy="100" r="3" fill="white"/>
//                 {/* Pulse ring */}
//                 <circle cx="145" cy="100" r="20" fill="none" stroke="#F4A228" strokeWidth="1.5" opacity="0.4"/>
//                 <circle cx="145" cy="100" r="28" fill="none" stroke="#F4A228" strokeWidth="1" opacity="0.2"/>
//                 {/* Label */}
//                 <text x="162" y="97" fill="#1B4332" fontSize="12" fontWeight="700" fontFamily="Inter,sans-serif">Patna</text>
//                 <text x="162" y="110" fill="#6B7280" fontSize="9" fontFamily="Inter,sans-serif">HQ & Active Zone</text>
//                 {/* Expansion dots */}
//                 {[[80,80],[190,130],[110,150],[200,70]].map(([x,y],i) => (
//                   <circle key={i} cx={x} cy={y} r="5" fill="#40916C" opacity="0.4"/>
//                 ))}
//                 <text x="150" y="200" textAnchor="middle" fill="#6B7280" fontSize="10" fontFamily="Inter,sans-serif">Bihar, India — Expanding Soon</text>
//               </svg>
//               <div style={{ display:'flex', gap:12, marginTop:16, justifyContent:'center' }}>
//                 {[{c:'#1B4332',l:'Active — Patna'},{c:'#40916C',l:'Coming Soon'}].map(b => (
//                   <div key={b.l} style={{ display:'flex', alignItems:'center', gap:6, fontFamily:"'Inter',sans-serif", fontSize:11, color:C.muted }}>
//                     <div style={{ width:10, height:10, borderRadius:'50%', background:b.c }}/>
//                     {b.l}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div style={{ flex:1, minWidth:280 }}>
//             <div className="fd-reveal" style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>WHERE WE DELIVER</div>
//             <h2 className="fd-reveal fd-reveal-d1" style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(26px,3.5vw,40px)', color:C.dark, marginBottom:20, lineHeight:1.15 }}>
//               Starting from Patna,<br />
//               <span style={{ color:C.deepGreen }}>expanding across Bihar.</span>
//             </h2>
//             <p className="fd-reveal fd-reveal-d2" style={{ fontFamily:"'Inter',sans-serif", fontSize:16, color:'#4B5563', lineHeight:1.8, marginBottom:28 }}>
//               We currently serve restaurants, hospitals, hotels, and kirana stores across <strong>Patna and nearby areas</strong>. Our network of local farmers ensures produce travels no more than 100km from farm to your doorstep.
//             </p>
//             <div className="fd-reveal" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:28 }}>
//               {[
//                 { area:'Patna City', status:'✅ Active', color:'#D1FAE5' },
//                 { area:'Patna Sahib', status:'✅ Active', color:'#D1FAE5' },
//                 { area:'Danapur', status:'🔜 Soon', color:'#FEF3C7' },
//                 { area:'Hajipur', status:'🔜 Soon', color:'#FEF3C7' },
//                 { area:'Muzaffarpur', status:'📋 Planned', color:'#F3F4F6' },
//                 { area:'Gaya', status:'📋 Planned', color:'#F3F4F6' },
//               ].map(a => (
//                 <div key={a.area} style={{ background:a.color, borderRadius:10, padding:'10px 14px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
//                   <span style={{ fontFamily:"'Inter',sans-serif", fontSize:13, fontWeight:600, color:C.dark }}>{a.area}</span>
//                   <span style={{ fontFamily:"'Inter',sans-serif", fontSize:12, color:C.muted }}>{a.status}</span>
//                 </div>
//               ))}
//             </div>
//             <button className="fd-btn-gold" onClick={() => navigate('/login')} style={{ borderRadius:8 }}>Check Your Area →</button>
//           </div>
//         </div>
//       </section>

//       {/* ── TESTIMONIALS ── */}
//       <section style={{ background:C.cream, padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:1100, margin:'0 auto' }}>
//           <div className="fd-reveal" style={{ textAlign:'center', marginBottom:56 }}>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>WHAT PARTNERS SAY</div>
//             <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(28px,4vw,42px)', color:C.dark }}>They switched. They never looked back.</h2>
//           </div>
//           <div className="fd-test-grid" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }}>
//             {[
//               { q:"We've been ordering from FarmDirect for 6 months. The tomatoes are so fresh they last 4 extra days compared to what we got from the mandi. Our chef noticed immediately. The savings on wastage alone cover our delivery cost.", name:'Ramesh Gupta', biz:'Spice Garden Restaurant, Patna', init:'R', bg:'#EEF6F0' },
//               { q:"As a kirana store, margins matter. FarmDirect gives us wholesale prices and delivers at 6 AM — before we open. Customers always get the freshest produce and they know it. Business is genuinely up 30%.", name:'Sunita Patel', biz:'Patel Kirana Store, Patna', init:'S', bg:'#FFF3E0' },
//               { q:"The cashews and almonds we get are top quality — far better than what I used to source. We run a sweet shop, our customers can taste the difference. FarmDirect is the real deal.", name:'Mohammed Raza', biz:'Raza Sweets & Bakery, Patna', init:'M', bg:'#F0F4FF' },
//             ].map((t, i) => (
//               <div key={i} className="fd-test-card fd-reveal" style={{ transitionDelay:`${i*0.1}s` }}>
//                 <div style={{ position:'absolute', top:12, right:16, fontFamily:"'Playfair Display',Georgia,serif", fontSize:120, color:C.leafGreen, opacity:0.08, lineHeight:1, zIndex:0 }}>"</div>
//                 <div style={{ position:'relative', zIndex:1 }}>
//                   <div style={{ color:C.gold, fontSize:18, marginBottom:16 }}>★★★★★</div>
//                   <p style={{ fontFamily:"'Inter',sans-serif", fontSize:14, color:'#374151', lineHeight:1.8, marginBottom:24, fontStyle:'italic' }}>"{t.q}"</p>
//                   <div style={{ display:'flex', alignItems:'center', gap:12 }}>
//                     <div style={{ width:44, height:44, background:t.bg, border:`2px solid ${C.deepGreen}20`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:18, color:C.deepGreen }}>{t.init}</div>
//                     <div>
//                       <div style={{ fontFamily:"'Inter',sans-serif", fontWeight:700, fontSize:14, color:C.dark }}>{t.name}</div>
//                       <div style={{ fontFamily:"'Inter',sans-serif", fontSize:12, color:C.muted }}>{t.biz}</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── FAQs ── */}
//       <section style={{ background:C.white, padding:'96px 7%' }} className="fd-section-pad">
//         <div style={{ maxWidth:780, margin:'0 auto' }}>
//           <div className="fd-reveal" style={{ textAlign:'center', marginBottom:52 }}>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:16 }}>FAQs</div>
//             <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(26px,3.5vw,40px)', color:C.dark }}>Questions we get all the time</h2>
//           </div>
//           <FaqList />
//         </div>
//       </section>

//       {/* ── CTA BANNER ── */}
//       <section style={{ background:'linear-gradient(135deg,#1B4332 0%,#2D6A4F 50%,#40916C 100%)', padding:'80px 7%', position:'relative', overflow:'hidden' }} className="fd-section-pad">
//         {['🌾','🥕','🍅','🌿','🥦','🍌'].map((e,i) => (
//           <div key={i} style={{ position:'absolute', fontSize:48+i*8, opacity:0.07, userSelect:'none', top:`${10+i*14}%`, left: i%2===0 ? `${i*12}%` : 'auto', right: i%2!==0 ? `${(i-1)*8}%` : 'auto' }}>{e}</div>
//         ))}
//         <div style={{ maxWidth:700, margin:'0 auto', textAlign:'center', position:'relative', zIndex:1 }}>
//           <div className="fd-reveal">
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:'rgba(255,255,255,0.6)', letterSpacing:'2px', textTransform:'uppercase', marginBottom:20 }}>JOIN FARMDIRECT</div>
//             <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:'clamp(28px,4.5vw,52px)', color:'#fff', marginBottom:16, lineHeight:1.1 }}>
//               Ready for fresher produce<br />at your doorstep?
//             </h2>
//             <p style={{ fontFamily:"'Inter',sans-serif", fontSize:18, color:'rgba(255,255,255,0.75)', marginBottom:40, lineHeight:1.6 }}>
//               Join 100+ stores and restaurants who switched to FarmDirect.<br />Contact us and we'll visit you within 48 hours.
//             </p>
//             <div className="fd-cta-btns" style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
//               <button className="fd-btn-gold" onClick={() => navigate('/login')} style={{ fontSize:17, padding:'16px 40px', borderRadius:8 }}>Become a Partner →</button>
//               <button className="fd-btn-outline-white" style={{ fontSize:15, padding:'14px 28px', borderRadius:8 }}>📞 Call Us Now</button>
//             </div>
//             <div style={{ marginTop:32, fontFamily:"'Inter',sans-serif", fontSize:13, color:'rgba(255,255,255,0.5)' }}>
//               No commitment required. We visit you first, you decide.
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── FOOTER ── */}
//       <footer id="contact" style={{ background:C.nearBlack, padding:'60px 7% 30px' }}>
//         <div className="fd-footer-grid" style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1.5fr', gap:48, marginBottom:48 }}>
//           <div>
//             <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
//               <div style={{ width:36, height:36, background:C.leafGreen, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🌾</div>
//               <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:800, fontSize:20, color:'#fff' }}>FarmDirect</div>
//             </div>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:14, color:'rgba(255,255,255,0.45)', lineHeight:1.7, marginBottom:20 }}>From the farm. To your door.<br />Supporting Indian farmers since day one.</div>
//             <div style={{ display:'flex', gap:12 }}>
//               {['📘','📸','🐦'].map(s => (
//                 <div key={s} style={{ width:36, height:36, background:'rgba(255,255,255,0.07)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, cursor:'pointer' }}>{s}</div>
//               ))}
//             </div>
//           </div>
//           {[
//             { title:'Company', links:['About Us','How It Works','Our Farmers','Careers'] },
//             { title:'For Partners', links:['Become a Partner','Partner Login','Order Tracking','FAQs'] },
//           ].map(col => (
//             <div key={col.title}>
//               <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:20 }}>{col.title}</div>
//               {col.links.map(l => (
//                 <div key={l} style={{ fontFamily:"'Inter',sans-serif", fontSize:14, color:'rgba(255,255,255,0.6)', marginBottom:12, cursor:'pointer', transition:'color 0.2s' }}
//                   onMouseEnter={e => e.target.style.color='#fff'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>{l}</div>
//               ))}
//             </div>
//           ))}
//           <div>
//             <div style={{ fontFamily:"'Inter',sans-serif", fontSize:11, fontWeight:700, color:C.leafGreen, letterSpacing:'2px', textTransform:'uppercase', marginBottom:20 }}>GET IN TOUCH</div>
//             {[
//               { icon:'📍', text:'Patna, Bihar, India' },
//               { icon:'📞', text:'+91 98765 43210' },
//               { icon:'✉️', text:'hello@farmdirect.in' },
//               { icon:'⏰', text:'Mon–Sat, 6 AM – 8 PM' },
//             ].map(c => (
//               <div key={c.text} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:12, fontFamily:"'Inter',sans-serif", fontSize:14, color:'rgba(255,255,255,0.65)' }}>
//                 <span>{c.icon}</span><span>{c.text}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:24, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
//           <div style={{ fontFamily:"'Inter',sans-serif", fontSize:13, color:'rgba(255,255,255,0.35)' }}>© 2025 FarmDirect. All rights reserved.</div>
//           <div style={{ fontFamily:"'Inter',sans-serif", fontSize:13, color:'rgba(255,255,255,0.35)' }}>Made with ❤️ for Indian Farmers</div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// function FaqList() {
//   const [open, setOpen] = useState(null);
//   const faqs = [
//     { q:'What is FarmDirect?', a:'FarmDirect is a B2B farm-to-business delivery platform. We source vegetables, fruits, and dry fruits directly from local farmers and deliver them to restaurants, hospitals, hotels, kirana stores, and canteens in Patna. No middlemen, no cold storage delays.' },
//     { q:'Do I need to pay upfront?', a:'No. We work on a pay-on-delivery basis. You receive the produce, inspect the quality, and then pay. If something is not up to standard, we take it back — no questions asked. We would rather take a loss than deliver substandard produce.' },
//     { q:'What is the minimum order quantity?', a:'Minimum order is 5kg per product. You can order from 5kg to 100kg per product in multiples of 5kg. There\'s no minimum total order value to get started as a partner.' },
//     { q:'How fresh is the produce?', a:'All produce travels from farm to your door in under 24 hours. We do not use cold storage — everything is fresh-harvested and delivered the same or next morning. Your tomatoes were on the plant yesterday.' },
//     { q:'How do I become a partner?', a:'Simply click "Become a Partner" and our team will visit your store within 48 hours. We will understand your requirements, set up your account, and you can start ordering the same day.' },
//     { q:'Do you deliver every day?', a:'Yes. We deliver 7 days a week, including Sundays and holidays. Orders placed before 8 PM are delivered the next morning. Orders placed before noon can be delivered the same evening.' },
//     { q:'What happens if I\'m not satisfied with quality?', a:'We have a 100% satisfaction guarantee. If any item does not meet your expectations, we will either replace it or give you a full credit for that item. We will also understand what went wrong so it doesn\'t happen again.' },
//   ];
//   return (
//     <div>
//       {faqs.map((f, i) => (
//         <div key={i} className="fd-reveal" style={{ borderBottom:`1px solid rgba(0,0,0,0.06)`, transitionDelay:`${i*0.05}s` }}>
//           <button onClick={() => setOpen(open===i ? null : i)} style={{
//             width:'100%', textAlign:'left', padding:'20px 0', background:'none', border:'none', cursor:'pointer',
//             display:'flex', justifyContent:'space-between', alignItems:'center', gap:16,
//           }}>
//             <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:17, color:C.dark }}>{f.q}</span>
//             <span style={{ fontSize:20, color:C.leafGreen, flexShrink:0, transition:'transform 0.2s', transform: open===i ? 'rotate(45deg)' : 'none' }}>+</span>
//           </button>
//           {open===i && (
//             <div style={{ paddingBottom:20, fontFamily:"'Inter',sans-serif", fontSize:15, color:'#4B5563', lineHeight:1.8, animation:'fadeInUp 0.2s ease' }}>
//               {f.a}
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }



//codex

import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const C = {
  cream: '#F7F2E8',
  softCream: '#FFF9EC',
  deepGreen: '#1B4332',
  leafGreen: '#40916C',
  paleGreen: '#C8DFA6',
  yellow: '#F4C542',
  gold: '#F4A228',
  dark: '#252525',
  muted: '#5F6368',
  white: '#FFFFFF',
  nearBlack: '#111827',
};

const navLinks = [
  ['#how-it-works', 'How It Works'],
  ['#products', 'Products'],
  ['#farmers', 'Our Farmers'],
  ['#delivery', 'Delivery'],
  ['#contact', 'Contact'],
];

const rotatingProducts = [
  {
    label: 'Fresh Vegetables',
    title: 'Morning-picked vegetables for daily kitchens',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=90',
  },
  {
    label: 'Seasonal Fruits',
    title: 'Seasonal fruits sourced through trusted growers',
    img: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=900&q=90',
  },
  {
    label: 'Whole Grains',
    title: 'Clean grains for stores, cafes, and bulk buyers',
    img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=900&q=90',
  },
  {
    label: 'Indian Pulses',
    title: 'Everyday dals and pulses with reliable availability',
    img: 'download.jpg',
  },
  {
    label: 'Premium Dry Fruits',
    title: 'Quality dry fruits for sweet shops and retail counters',
    img: 'dates.jpg',
  },
];

const categories = [
  {
    name: 'Vegetables',
    copy: 'Tomatoes, onions, potatoes, greens, and daily kitchen staples.',
    img: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=700&q=90',
  },
  {
    name: 'Fruits',
    copy: 'Seasonal fruits for stores, juice counters, and food service.',
    img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&q=90',
  },
  {
    name: 'Grains',
    copy: 'Rice, wheat, millet, and other whole grains in business quantities.',
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700&q=90',
  },
  {
    name: 'Pulses',
    copy: 'Reliable supply of dals, beans, and pulses for everyday demand.',
    img: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=700&q=90',
  },
  {
    name: 'Dry Fruits',
    copy: 'Cashews, almonds, raisins, and premium essentials for retailers.',
    img: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=700&q=90',
  },
  {
    name: 'Leafy Greens',
    copy: 'Fresh spinach, coriander, methi, and greens sourced carefully.',
    img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=700&q=90',
  },
  {
    name: 'Mushrooms',
    copy: 'Clean, packed mushrooms for restaurants and commercial kitchens.',
    img: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=700&q=90',
  },
  {
    name: 'Seasonal Specials',
    copy: 'Harvest-led products that change with local farm availability.',
    img: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=700&q=90',
  },
];

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes productFade {
    from { opacity: 0; transform: translateX(18px) scale(0.985); }
    to { opacity: 1; transform: translateX(0) scale(1); }
  }

  @keyframes mapPulse {
    0%, 100% { r: 5; opacity: 1; }
    50% { r: 13; opacity: 0.24; }
  }

  @keyframes mapFill {
    0%, 100% { fill: #C8DFA6; }
    45%, 65% { fill: #FFFFFF; }
  }

  @keyframes lineDraw {
    0%, 100% { stroke-dashoffset: 320; opacity: 0.25; }
    45%, 65% { stroke-dashoffset: 0; opacity: 0.75; }
  }

  .fd-page {
    min-height: 100vh;
    overflow-x: hidden;
    background: #F7F2E8;
    color: #252525;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  .fd-container {
    width: min(1180px, calc(100% - 48px));
    margin: 0 auto;
  }

  .fd-nav-link {
    color: #252525;
    text-decoration: none;
    font-size: 14px;
    font-weight: 800;
    transition: color 0.2s ease, opacity 0.2s ease;
  }

  .fd-nav-link:hover { color: #40916C; }

  .fd-btn {
    border: 0;
    border-radius: 8px;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    font-weight: 800;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease;
  }

  .fd-btn:hover { transform: translateY(-2px); }

  .fd-btn-gold {
    background: #F4A228;
    color: #252525;
    box-shadow: 0 10px 24px rgba(244, 162, 40, 0.24);
  }

  .fd-btn-gold:hover {
    background: #F4C542;
    box-shadow: 0 14px 30px rgba(244, 162, 40, 0.32);
  }

  .fd-btn-outline {
    background: transparent;
    color: #1B4332;
    border: 2px solid #1B4332;
  }

  .fd-btn-outline:hover {
    background: #1B4332;
    color: #FFFFFF;
  }

  .fd-reveal {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }

  .fd-reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .fd-card-hover {
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }

  .fd-card-hover:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 44px rgba(27, 67, 50, 0.14);
  }

  .fd-product-media {
    animation: productFade 0.65s ease both;
  }

  .fd-map-fill {
    animation: mapFill 5s ease-in-out infinite;
  }

  .fd-map-line {
    stroke-dasharray: 320;
    animation: lineDraw 5s ease-in-out infinite;
  }

  .fd-map-dot {
    animation: mapPulse 2.2s ease-in-out infinite;
  }

  .fd-mobile-menu {
    display: none;
  }

  @media (max-width: 900px) {
    .fd-container { width: min(100% - 32px, 680px); }
    .fd-nav-center, .fd-nav-actions { display: none !important; }
    .fd-hamburger { display: inline-flex !important; }
    .fd-mobile-menu.open { display: flex; }
    .fd-hero-grid,
    .fd-split-grid,
    .fd-map-grid {
      grid-template-columns: 1fr !important;
    }
    .fd-hero {
      padding-top: 112px !important;
    }
    .fd-hero-title {
      font-size: 44px !important;
    }
    .fd-hero-image {
      min-height: 360px !important;
    }
    .fd-steps,
    .fd-categories,
    .fd-footer-grid {
      grid-template-columns: 1fr !important;
    }
    .fd-two-cols {
      grid-template-columns: 1fr !important;
    }
  }

  @media (max-width: 560px) {
    .fd-container { width: min(100% - 28px, 520px); }
    .fd-hero-title { font-size: 36px !important; }
    .fd-section { padding: 64px 0 !important; }
    .fd-hero-buttons { flex-direction: column; }
    .fd-hero-buttons .fd-btn { width: 100%; }
    .fd-categories { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 14px !important; }
    .fd-category-copy { display: none; }
    .fd-map-card { padding: 18px !important; }
  }
`;

function Icon({ type }) {
  const common = {
    width: 42,
    height: 42,
    viewBox: '0 0 42 42',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
  };

  if (type === 'account') {
    return (
      <svg {...common}>
        <rect x="7" y="9" width="28" height="24" rx="5" stroke={C.dark} strokeWidth="3" />
        <path d="M13 21l6 6 11-14" stroke={C.leafGreen} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'source') {
    return (
      <svg {...common}>
        <path d="M10 28c10-2 17-9 21-20 3 14-2 23-15 27" stroke={C.deepGreen} strokeWidth="3" strokeLinecap="round" />
        <path d="M14 27c4 1 8 3 11 7" stroke={C.leafGreen} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="8" y="13" width="21" height="15" rx="3" stroke={C.dark} strokeWidth="3" />
      <path d="M29 18h4l3 5v5h-7V18z" stroke={C.dark} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="15" cy="31" r="3" fill={C.leafGreen} />
      <circle cx="31" cy="31" r="3" fill={C.leafGreen} />
    </svg>
  );
}

function ImageWithFallback({ src, alt, style, fallbackLabel, loading = 'lazy', className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={className}
        style={{
          ...style,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: C.paleGreen,
          color: C.deepGreen,
          fontWeight: 800,
          textAlign: 'center',
          padding: 24,
        }}
      >
        {fallbackLabel || alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);

  const active = rotatingProducts[activeProduct];

  const cityDots = useMemo(() => ([
    ['Delhi NCR', 176, 84],
    ['Ahmedabad', 122, 151],
    ['Mumbai', 132, 187],
    ['Pune', 142, 203],
    ['Hyderabad', 177, 218],
    ['Bengaluru', 169, 265],
    ['Chennai', 201, 282],
    ['Nagpur', 171, 166],
  ]), []);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveProduct((current) => (current + 1) % rotatingProducts.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.12 });

    const nodes = document.querySelectorAll('.fd-reveal');
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight) node.classList.add('visible');
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const goLogin = () => navigate('/login');

  return (
    <div className="fd-page">
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 78,
          background: 'rgba(247, 242, 232, 0.96)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 2px 18px rgba(0,0,0,0.06)',
          borderBottom: '1px solid rgba(27,67,50,0.08)',
        }}
      >
        <div
          className="fd-container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              border: 0,
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: C.deepGreen,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span style={{ width: 16, height: 16, borderRadius: '70% 0 70% 0', background: C.gold, transform: 'rotate(-18deg)' }} />
            </span>
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 25,
                fontWeight: 900,
                color: C.dark,
                letterSpacing: '-0.3px',
              }}
            >
              FarmDirect
            </span>
          </button>

          <div className="fd-nav-center" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {navLinks.map(([href, label]) => (
              <a key={label} href={href} className="fd-nav-link">
                {label}
              </a>
            ))}
          </div>

          <div className="fd-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="fd-btn fd-btn-outline" onClick={goLogin} style={{ padding: '11px 18px' }}>
              Partner Login
            </button>
            <button className="fd-btn fd-btn-gold" onClick={goLogin} style={{ padding: '13px 24px' }}>
              Get Started
            </button>
          </div>

          <button
            className="fd-hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Open menu"
            style={{
              display: 'none',
              width: 42,
              height: 42,
              borderRadius: 8,
              border: `2px solid ${C.deepGreen}`,
              background: 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <span style={{ width: 18, height: 2, background: C.dark, boxShadow: '0 6px 0 #252525, 0 -6px 0 #252525' }} />
          </button>
        </div>

        <div
          className={`fd-mobile-menu ${mobileOpen ? 'open' : ''}`}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 78,
            flexDirection: 'column',
            gap: 0,
            padding: '10px 24px 22px',
            background: C.cream,
            boxShadow: '0 18px 30px rgba(0,0,0,0.10)',
          }}
        >
          {navLinks.map(([href, label]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              style={{
                color: C.dark,
                textDecoration: 'none',
                padding: '15px 0',
                borderBottom: '1px solid rgba(0,0,0,0.07)',
                fontWeight: 800,
              }}
            >
              {label}
            </a>
          ))}
          <button className="fd-btn fd-btn-gold" onClick={goLogin} style={{ marginTop: 16, padding: '14px 20px' }}>
            Become a Partner
          </button>
        </div>
      </nav>
//yaha basically tum first wale section or photo ko tum upar shift kar sakte
      <section className="fd-hero fd-section" style={{ padding: '75px 0 86px', background: C.cream }}>
        <div className="fd-container fd-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.02fr 0.98fr', gap: 58, alignItems: 'center' }}>
          <div>
            <div
              className="fd-reveal"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 13px',
                background: C.white,
                border: '1px solid rgba(27,67,50,0.10)',
                borderRadius: 999,
                color: C.deepGreen,
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: 1.4,
                textTransform: 'uppercase',
                boxShadow: '0 8px 22px rgba(27,67,50,0.06)',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: 99, background: C.leafGreen }} />
              Farm-fresh supply for Indian businesses
            </div>

            <h1
              className="fd-reveal fd-hero-title"
              style={{
                margin: '24px 0 20px',
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 66,
                lineHeight: 1.03,
                letterSpacing: '-0.8px',
                color: C.dark,
                fontWeight: 900,
              }}
            >
              Fresh produce,
              <br />
              direct from farms
              <br />
              <span style={{ color: C.deepGreen }}>to your business.</span>
            </h1>

            <p
              className="fd-reveal"
              style={{
                maxWidth: 590,
                fontSize: 18,
                lineHeight: 1.75,
                color: C.muted,
                margin: '0 0 32px',
              }}
            >
              FarmDirect helps restaurants, kirana stores, cafes, and food businesses source vegetables, fruits, grains, pulses, and dry fruits directly from trusted Indian farmers. Better freshness, fair pricing, and reliable delivery without middlemen.
            </p>

            <div className="fd-reveal fd-hero-buttons" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button className="fd-btn fd-btn-gold" onClick={goLogin} style={{ padding: '16px 30px' }}>
                Become a Partner
              </button>
              <button className="fd-btn fd-btn-outline" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 28px' }}>
                Explore Products
              </button>
            </div>

            <p className="fd-reveal" style={{ marginTop: 22, color: C.deepGreen, fontSize: 14, fontWeight: 800 }}>
              Trusted by stores, restaurants, and fresh produce buyers across Indian cities.
            </p>
          </div>

          <div
            className="fd-reveal fd-hero-image"
            style={{
              position: 'relative',
              minHeight: 560,
              borderRadius: 24,
              overflow: 'hidden',
              background: C.white,
              boxShadow: '0 24px 70px rgba(27, 67, 50, 0.18)',
            }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1518843875459-f738682238a6?w=1200&q=90"
             //src="farmer2.jpg"
              alt="Fresh vegetables in farm crates"
              fallbackLabel="Fresh farm produce"
              loading="eager"
              style={{ width: '100%', height: '100%', minHeight: 560, objectFit: 'cover', display: 'block' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(27,67,50,0.00), rgba(27,67,50,0.10))' }} />
            <div
              style={{
                position: 'absolute',
                left: 22,
                bottom: 22,
                background: 'rgba(255,255,255,0.94)',
                color: C.deepGreen,
                padding: '14px 18px',
                borderRadius: 14,
                boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                fontWeight: 900,
                maxWidth: 260,
              }}
            >
              Freshly sourced every morning
              <div style={{ color: C.muted, fontWeight: 600, fontSize: 12, marginTop: 4 }}>Packed for restaurants, stores, and commercial kitchens.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="fd-section" style={{ position: 'relative', padding: '104px 0 96px', background: C.yellow, overflow: 'hidden' }}>
        <svg viewBox="0 0 1440 95" preserveAspectRatio="none" style={{ position: 'absolute', top: -1, left: 0, width: '100%', height: 88 }}>
          <path d="M0 0H1440V52C1160 96 842 74 604 34C360 -7 160 18 0 58V0Z" fill={C.cream} />
        </svg>

        <div className="fd-container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="fd-reveal" style={{ textAlign: 'center', marginBottom: 54 }}>
            <h2 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(36px, 5vw, 54px)', fontWeight: 900, color: C.dark }}>
              FarmDirect 101
            </h2>
          </div>

          <div className="fd-steps" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
            {[
              ['account', '1. Tell us what you need', 'Share your daily or weekly produce requirement for your store, restaurant, cafe, or kitchen.'],
              ['source', '2. We source directly', 'Our team coordinates with verified farmers and suppliers to arrange fresh vegetables, fruits, grains, pulses, and dry fruits.'],
              ['truck', '3. You receive fresh supply', 'Your order is packed and delivered with consistent quality, fair pricing, and no unnecessary middlemen.'],
            ].map(([icon, title, copy], index) => (
              <div key={title} className="fd-reveal" style={{ transitionDelay: `${index * 0.1}s`, textAlign: 'center' }}>
                <div style={{ width: 116, height: 116, margin: '0 auto 22px', borderRadius: '50%', background: C.softCream, display: 'grid', placeItems: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.08)' }}>
                  <Icon type={icon} />
                </div>
                <h3 style={{ margin: '0 0 12px', fontSize: 22, color: C.dark, fontWeight: 900 }}>{title}</h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: '#3D3D3D' }}>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="fd-section" style={{ padding: '96px 0', background: C.softCream }}>
        <div className="fd-container fd-split-grid" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 68, alignItems: 'center' }}>
          <div className="fd-reveal">
            <div style={{ color: C.leafGreen, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.8, marginBottom: 16 }}>
              Seasonal supply
            </div>
            <h2 style={{ margin: '0 0 20px', fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(34px, 4.2vw, 52px)', lineHeight: 1.08, fontWeight: 900 }}>
              See what's available this season
            </h2>
            <p style={{ margin: '0 0 26px', color: C.muted, fontSize: 18, lineHeight: 1.7 }}>
              Our supply changes with the season and local harvests. Browse fresh vegetables, fruits, grains, pulses, dry fruits, and everyday essentials sourced for business buyers.
            </p>
            <button className="fd-btn fd-btn-outline" onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 24px' }}>
              View Product Range
            </button>
          </div>

          <div className="fd-reveal" style={{ position: 'relative', minHeight: 410 }}>
            <div style={{ position: 'absolute', inset: '9% 0 8% 12%', borderRadius: '50%', background: '#7898B8' }} />
            <div
              key={active.label}
              className="fd-product-media"
              style={{
                position: 'relative',
                background: C.white,
                borderRadius: 24,
                overflow: 'hidden',
                boxShadow: '0 20px 58px rgba(27,67,50,0.16)',
              }}
            >
              <ImageWithFallback
                src={active.img}
                alt={active.label}
                fallbackLabel={active.label}
                style={{ width: '100%', height: 340, objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '20px 24px 24px' }}>
                <div style={{ fontSize: 13, color: C.leafGreen, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.4 }}>{active.label}</div>
                <div style={{ marginTop: 6, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 900, color: C.dark }}>{active.title}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 18 }}>
              {rotatingProducts.map((item, index) => (
                <button
                  key={item.label}
                  aria-label={item.label}
                  onClick={() => setActiveProduct(index)}
                  style={{
                    width: index === activeProduct ? 28 : 9,
                    height: 9,
                    borderRadius: 99,
                    border: 0,
                    background: index === activeProduct ? C.deepGreen : 'rgba(27,67,50,0.22)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="delivery" className="fd-section" style={{ position: 'relative', padding: '105px 0', background: C.paleGreen, overflow: 'hidden' }}>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ position: 'absolute', top: -1, left: 0, width: '100%', height: 84 }}>
          <path d="M0 0H1440V46C1202 86 950 55 727 32C432 2 210 7 0 60V0Z" fill={C.softCream} />
        </svg>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0, width: '100%', height: 84 }}>
          <path d="M0 90H1440V23C1180 63 992 50 738 36C467 21 216 16 0 73V90Z" fill={C.cream} />
        </svg>

        <div className="fd-container fd-map-grid" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'center' }}>
          <div className="fd-reveal fd-map-card" style={{ background: 'rgba(255,255,255,0.36)', borderRadius: 26, padding: 34, border: '1px solid rgba(27,67,50,0.12)' }}>
            <svg viewBox="0 0 320 360" style={{ width: '100%', display: 'block' }} role="img" aria-label="Animated India delivery map">
              <path
                className="fd-map-fill"
                d="M166 18L187 37L204 34L214 53L209 72L225 92L221 112L238 130L230 152L245 171L232 193L238 214L219 229L218 251L199 262L191 285L171 296L162 330L145 296L124 284L119 258L99 246L95 225L76 214L83 190L67 174L77 153L70 133L88 119L84 96L102 82L104 61L126 55L139 35L158 38Z"
                fill={C.paleGreen}
                stroke={C.deepGreen}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path className="fd-map-line" d="M169 265C160 235 156 206 170 166C184 126 183 103 176 84" fill="none" stroke={C.deepGreen} strokeWidth="2" />
              <path className="fd-map-line" d="M169 265C144 229 135 190 122 151" fill="none" stroke={C.deepGreen} strokeWidth="2" />
              <path className="fd-map-line" d="M169 265C184 246 193 229 201 282" fill="none" stroke={C.deepGreen} strokeWidth="2" />
              {cityDots.map(([city, x, y], index) => (
                <g key={city}>
                  <circle className="fd-map-dot" cx={x} cy={y} r="5" fill={C.gold} style={{ animationDelay: `${index * 0.18}s` }} />
                  <circle cx={x} cy={y} r="4" fill={C.deepGreen} />
                </g>
              ))}
            </svg>
          </div>

          <div className="fd-reveal">
            <div style={{ color: C.deepGreen, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.8, marginBottom: 16 }}>
              Where we deliver
            </div>
            <h2 style={{ margin: '0 0 20px', fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(34px, 4vw, 52px)', lineHeight: 1.08, fontWeight: 900 }}>
              Building a fresh supply network across India.
            </h2>
            <p style={{ margin: '0 0 28px', color: '#334034', fontSize: 18, lineHeight: 1.75 }}>
              FarmDirect is building a reliable fresh produce supply network across Indian cities, starting with high-demand business hubs and expanding with every partner we serve.
            </p>
            <div className="fd-two-cols" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
              {cityDots.map(([city]) => (
                <div key={city} style={{ padding: '11px 13px', background: 'rgba(255,255,255,0.48)', borderRadius: 10, color: C.deepGreen, fontWeight: 800, fontSize: 14 }}>
                  {city}
                </div>
              ))}
            </div>
            <button className="fd-btn fd-btn-gold" onClick={goLogin} style={{ padding: '15px 25px' }}>
              Check delivery availability
            </button>
          </div>
        </div>
      </section>

      <section id="farmers" className="fd-section" style={{ padding: '96px 0', background: C.cream }}>
        <div className="fd-container fd-split-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 68, alignItems: 'center' }}>
          <div className="fd-reveal" style={{ position: 'relative' }}>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1000&q=90"
              alt="Indian farm sourcing"
              fallbackLabel="Farm sourcing"
              style={{ width: '100%', height: 500, objectFit: 'cover', borderRadius: 24, boxShadow: '0 22px 58px rgba(27,67,50,0.16)' }}
            />
          </div>

          <div className="fd-reveal">
            <div style={{ color: C.leafGreen, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.8, marginBottom: 16 }}>
              Our sourcing story
            </div>
            <h2 style={{ margin: '0 0 20px', fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(34px, 4vw, 52px)', lineHeight: 1.08, fontWeight: 900 }}>
              Built around real farmers, not middlemen.
            </h2>
            <p style={{ margin: '0 0 26px', color: C.muted, fontSize: 18, lineHeight: 1.75 }}>
              We work closer to the source so businesses receive fresher produce and farmers get better visibility for what they grow. Every order supports a cleaner, more transparent supply chain.
            </p>
            {[
              'Verified farm and supplier network',
              'Morning-sourced fresh produce',
              'Fairer pricing and less wastage',
              'Reliable supply for business buyers',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, color: C.dark, fontWeight: 800 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: C.deepGreen, display: 'grid', placeItems: 'center', color: C.white, fontSize: 13 }}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="fd-section" style={{ padding: '96px 0', background: C.softCream }}>
        <div className="fd-container">
          <div className="fd-reveal" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 50px' }}>
            <div style={{ color: C.leafGreen, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.8, marginBottom: 14 }}>
              Product range
            </div>
            <h2 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(34px, 4vw, 50px)', lineHeight: 1.1, fontWeight: 900 }}>
              Everything your business needs from the farm side.
            </h2>
          </div>

          <div className="fd-categories" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {categories.map((cat, index) => (
              <div
                key={cat.name}
                className="fd-reveal fd-card-hover"
                style={{
                  transitionDelay: `${(index % 4) * 0.06}s`,
                  background: C.white,
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: '1px solid rgba(27,67,50,0.08)',
                  boxShadow: '0 8px 24px rgba(27,67,50,0.06)',
                }}
              >
                <ImageWithFallback
                  src={cat.img}
                  alt={cat.name}
                  fallbackLabel={cat.name}
                  style={{ width: '100%', height: 154, objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: 18 }}>
                  <h3 style={{ margin: '0 0 8px', fontFamily: "'Playfair Display', Georgia, serif", fontSize: 23, color: C.dark, fontWeight: 900 }}>
                    {cat.name}
                  </h3>
                  <p className="fd-category-copy" style={{ margin: 0, color: C.muted, lineHeight: 1.55, fontSize: 14 }}>
                    {cat.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fd-section" style={{ padding: '84px 0', background: C.deepGreen }}>
        <div className="fd-container fd-reveal" style={{ textAlign: 'center', maxWidth: 760 }}>
          <h2 style={{ margin: '0 0 16px', fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(34px, 4vw, 52px)', lineHeight: 1.08, fontWeight: 900, color: C.white }}>
            Ready to source fresher produce for your business?
          </h2>
          <p style={{ margin: '0 auto 34px', color: 'rgba(255,255,255,0.76)', fontSize: 18, lineHeight: 1.7 }}>
            Partner with FarmDirect and get reliable farm-fresh supply for your store, restaurant, or kitchen.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="fd-btn fd-btn-gold" onClick={goLogin} style={{ padding: '16px 30px' }}>
              Become a Partner
            </button>
            <button
              className="fd-btn"
              onClick={goLogin}
              style={{
                padding: '15px 28px',
                background: 'transparent',
                border: `2px solid ${C.white}`,
                color: C.white,
              }}
            >
              Login
            </button>
          </div>
        </div>
      </section>

      <footer id="contact" style={{ padding: '60px 0 30px', background: C.nearBlack }}>
        <div className="fd-container">
          <div className="fd-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr', gap: 44 }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 900, color: C.white, marginBottom: 12 }}>
                FarmDirect
              </div>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.58)', lineHeight: 1.7 }}>
                FarmDirect - From Indian farms to Indian businesses.
              </p>
            </div>

            {[
              ['Company', ['About Us', 'How It Works', 'Our Farmers', 'Careers']],
              ['Products', ['Vegetables', 'Fruits', 'Grains', 'Pulses']],
            ].map(([title, links]) => (
              <div key={title}>
                <div style={{ color: C.leafGreen, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.6, marginBottom: 16 }}>{title}</div>
                {links.map((link) => (
                  <div key={link} style={{ color: 'rgba(255,255,255,0.62)', marginBottom: 10, fontSize: 14 }}>{link}</div>
                ))}
              </div>
            ))}

            <div>
              <div style={{ color: C.leafGreen, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.6, marginBottom: 16 }}>
                Contact
              </div>
              {['Bengaluru, Karnataka, India', '+91 98765 43210', 'hello@farmdirect.in', 'Mon-Sat, 6 AM - 8 PM'].map((item) => (
                <div key={item} style={{ color: 'rgba(255,255,255,0.62)', marginBottom: 10, fontSize: 14 }}>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 42, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ color: 'rgba(255,255,255,0.42)', fontSize: 13 }}>© 2026 FarmDirect. All rights reserved.</div>
            <div style={{ color: 'rgba(255,255,255,0.42)', fontSize: 13 }}>Built for Indian farmers and Indian businesses.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}


