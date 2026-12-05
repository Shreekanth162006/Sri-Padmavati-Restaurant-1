import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu as MenuIcon, X, ChevronRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function BrandLogo({ light = false }) {
  return (
    <Link to="/" className="inline-flex items-center shrink-0" data-testid="restaurant-logo-link">
      <img decoding="async"
        src="/images/Logo/logo-transparent.png"
        alt="Sri Padmavati Restaurant"
        className={`w-auto object-contain transition-transform hover:scale-[1.02] ${
          light ? 'h-11 sm:h-12 brightness-0 invert' : 'h-9 sm:h-11 lg:h-12'
        }`}
      />
    </Link>
  );
}

export default function Navbar({ stickyBar = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { totalItemsCount, openCart, setIsTableModalOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
  }, [location.pathname]);

  // Hide the bar while scrolling down, reveal it on the first upward scroll.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        setHidden((current) => {
          if (mobileOpen || y < 80) return false;
          if (delta > 6) return true;
          if (delta < -6) return false;
          return current;
        });
        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Our Story', path: '/about' },
    { name: 'Specialities', path: '/girivalam' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const handleBookTable = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('reservation');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    setIsTableModalOpen(true);
  };

  return (
    <header
      className={`${
        stickyBar
          ? 'sticky top-0 z-30 w-full bg-[#ffffff]/95 backdrop-blur-md border-b border-[#650709]/10'
          : 'relative z-30 w-full pt-3 sm:pt-5'
      } transition-transform duration-300 ease-out ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      data-testid="site-navigation"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        <nav className="flex items-center justify-between gap-3 h-14 sm:h-16 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-6">
          {/* Left: Transparent Brand Logo */}
          <BrandLogo />

          {/* Center: Desktop Nav Links */}
          <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors ${
                  isActive(link.path)
                    ? 'text-[#650709] underline underline-offset-4 decoration-[#c69b52]'
                    : 'text-[#6d4b4d] hover:text-[#650709]'
                }`}
                data-testid={`nav-${link.name.toLowerCase().replace(/\s+/g, '-')}-link`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right: Desktop Actions */}
          <div className="hidden lg:flex items-center justify-end gap-2.5 shrink-0">
            {totalItemsCount > 0 && (
              <button
                onClick={openCart}
                aria-label="Open Cart"
                className="relative w-10 h-10 rounded-full border border-[#650709]/25 text-[#650709] hover:bg-[#650709] hover:text-white transition-colors flex items-center justify-center shrink-0"
              >
                <ShoppingBag size={16} />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#c69b52] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItemsCount}
                </span>
              </button>
            )}
            <button
              className="outline-btn whitespace-nowrap"
              data-testid="order-online-button"
              onClick={() => navigate('/order')}
            >
              Order Online
            </button>
            <button
              className="green-btn whitespace-nowrap"
              data-testid="nav-book-table-button"
              onClick={handleBookTable}
            >
              Book a Table
            </button>
          </div>

          {/* Right: Mobile & Tablet Actions (<1024px) */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {totalItemsCount > 0 && (
              <button
                onClick={openCart}
                aria-label="Open Cart"
                className="relative w-9 h-9 rounded-full border border-[#650709]/25 text-[#650709] flex items-center justify-center shrink-0"
              >
                <ShoppingBag size={15} />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#c69b52] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItemsCount}
                </span>
              </button>
            )}
            <button
              className="outline-btn !py-2 !px-3.5 !text-xs whitespace-nowrap"
              data-testid="mobile-order-button"
              onClick={() => navigate('/order')}
            >
              Order
            </button>
            <button
              className="w-9 h-9 rounded-full border border-[#650709]/20 text-[#650709] flex items-center justify-center shrink-0 hover:bg-[#650709]/5 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              data-testid="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Dropdown Drawer */}
        {mobileOpen && (
          <div
            className="lg:hidden absolute left-4 right-4 top-[calc(100%+8px)] bg-[#ffffff] rounded-2xl border border-[#650709]/15 shadow-royal-lg p-3.5 flex flex-col gap-1 z-40 animate-fade-in"
            data-testid="mobile-navigation-drawer"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3 py-3 text-sm font-semibold border-b border-[#650709]/10 ${
                  isActive(link.path) ? 'text-[#3d0406] bg-[#f7eaea]/35 rounded-lg' : 'text-[#650709]'
                }`}
                data-testid={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}-link`}
              >
                <span>{link.name}</span>
                <ChevronRight size={16} />
              </Link>
            ))}
            <button
              className="green-btn w-full mt-2"
              data-testid="mobile-book-table-button"
              onClick={handleBookTable}
            >
              Book a Table
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
