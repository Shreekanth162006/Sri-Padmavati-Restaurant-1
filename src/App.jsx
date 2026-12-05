import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import TableReservationModal from './components/TableReservationModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Seo from './components/Seo';

import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Order from './pages/Order';
import GirivalamSpecials from './pages/GirivalamSpecials';
import Reviews from './pages/Reviews';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="site flex flex-col min-h-screen relative font-sans selection:bg-[#f7eaea] selection:text-[#650709]">
      <Seo />
      <ScrollToTop />

      {/* Sticky navigation on every page; hides on scroll down and reappears on scroll up. */}
      <Navbar stickyBar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/order" element={<Order />} />
          <Route path="/girivalam" element={<GirivalamSpecials />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <MobileBottomNav />
      <FloatingWhatsApp />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <QuickViewModal />
      <TableReservationModal />
      <OrderSuccessModal />
    </div>
  );
}
