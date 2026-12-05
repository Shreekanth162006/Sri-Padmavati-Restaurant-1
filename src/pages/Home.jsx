import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  Utensils,
  Box,
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { useCart, WHATSAPP_PHONE } from '../context/CartContext';
import SreyaPalaceShowcase from '../components/SreyaPalaceShowcase';

const CAROUSEL_PHOTOS = [
  { src: '/images/Menu/ghee-roast-dosa.webp', alt: 'Crispy Ghee Dosai', menuId: 'item-124', position: 'center' },
  { src: '/images/Menu/meal-thali.webp', alt: 'Star Thali Meals', menuId: 'item-171', position: 'center' },
  { src: '/images/Menu/podi-thatte-idli.webp', alt: 'Podi Idly (15 Pcs)', menuId: 'item-103', position: 'center' },
  { src: '/images/Menu/veg-dum-biryani.webp', alt: 'Aromatic Veg Biryani', menuId: 'item-325', position: 'center' },
  { src: '/images/Menu/degree-filter-kaapi.webp', alt: 'South Indian Filter Coffee', menuId: 'item-529', position: 'center' },
  { src: '/images/Menu/medu-vada.webp', alt: 'Golden Crispy Medhu Vadai', menuId: 'item-105', position: 'center' },
  { src: '/images/Menu/elaneer-payasam.webp', alt: 'Fruit Salad with Ice Cream', menuId: 'item-553', position: 'center' },
  { src: '/images/Menu/Paneer_Tikka_5.webp', alt: 'Malai Paneer Tikka', menuId: 'item-224', position: 'center' },
  { src: '/images/Menu/ghee-pongal.webp', alt: 'Traditional Pongal', menuId: 'item-107', position: 'center' },
];

const SEASONAL_SPECIALS = [
  {
    name: 'Leaf & Ladle Feast',
    label: 'SEASONAL SPECIAL 01',
    description:
      'A generous pure sattvic banana leaf thali crafted for pilgrims and families to linger over together.',
    image: '/images/Menu/meal-thali.webp',
  },
  {
    name: 'The Morning Table',
    label: 'SEASONAL SPECIAL 02',
    description:
      'A bright breakfast spread inspired by slow Thiruvannamalai mornings—ghee podi idli, golden dosa, and freshly ground chutneys.',
    image: '/images/Menu/podi-thatte-idli.webp',
  },
  {
    name: 'Girivalam Energy Pack',
    label: 'SEASONAL SPECIAL 03',
    description:
      'Wholesome, lightly spiced vrat meals and brass-dabara degree filter kaapi to nourish your sacred walk around Arunachala.',
    image: '/images/Menu/degree-filter-kaapi.webp',
  },
];

const HOME_MENU_TABS = [
  { id: 'breakfast', label: 'Breakfast', categories: ['breakfast'] },
  { id: 'dosa', label: 'Dosa & Uthappam', categories: ['dosa'] },
  { id: 'meals', label: 'Lunch Meals', categories: ['meals'] },
  { id: 'main', label: 'Main Course', categories: ['curries', 'pulao-biryani', 'breads'] },
  { id: 'beverages', label: 'Drinks & Desserts', categories: ['beverages', 'desserts'] },
];

const GALLERY_MOSAIC = [
  { src: '/images/Ambience/WhatsApp%20Image%202026-11-30%20at%2011.30.37%20AM.webp', alt: 'Pure vegetarian dining hall at Sri Padmavati Restaurant, @SREYA PALACE' },
  { src: '/images/Menu/ghee-roast-dosa.webp', alt: 'Golden crispy ghee dosai' },
  { src: '/images/Menu/degree-filter-kaapi.webp', alt: 'South Indian filter coffee' },
  { src: '/images/Ambience/WhatsApp%20Image%202026-11-30%20at%2011.30.36%20AM.webp', alt: 'Clean family dining table setting at Sri Padmavati Restaurant' },
  { src: '/images/Menu/meal-thali.webp', alt: 'Traditional Star Thali vegetarian spread' },
  { src: '/images/Temple/temple-gopuram.webp', alt: 'Arunachaleswara Temple in Tiruvannamalai' },
];

function computeCardLayout(index, offset, viewportWidth, totalCards, isMobile) {
  const scale = isMobile ? Math.min(viewportWidth / 640, 1) : Math.min(viewportWidth / 1440, 1);
  const center = viewportWidth / 2;
  const step = (isMobile ? 96 : 148) * scale;
  const wrapSpan = totalCards * step;
  const raw = (((index * step - offset) % wrapSpan) + wrapSpan) % wrapSpan;
  const xCenter = raw - (wrapSpan - viewportWidth) / 2;

  const distNorm = Math.min(Math.abs(xCenter - center) / (0.76 * viewportWidth), 1.25);
  const clamped = Math.min(distNorm, 1);

  const width = (isMobile ? 96 : 118) * scale + (isMobile ? 34 : 66) * scale * (clamped ** 2);
  const height = (isMobile ? 178 : 246) * scale + (isMobile ? 60 : 116) * scale * (clamped ** 2.6);
  const y = (isMobile ? 16 : 20) * scale - (isMobile ? 13 : 27) * scale * (clamped ** 2);

  return {
    x: xCenter - width / 2,
    width,
    height,
    y,
    zIndex: Math.round(100 - 40 * clamped),
  };
}

function FoodCarousel({ onSelectPhoto }) {
  const shellRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, lastX: 0, moved: false, velocity: 0 });

  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const isMobile = viewportWidth <= 820;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    // Measure the carousel itself, not the window, so cards stay centred even when
    // the shell is narrower than the viewport on tablets/desktops.
    const shell = shellRef.current;
    if (!shell) return;

    const measure = () => setViewportWidth(shell.clientWidth || window.innerWidth);
    measure();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tick = (now) => {
      const dt = lastTimeRef.current ? Math.min(now - lastTimeRef.current, 40) : 0;
      lastTimeRef.current = now;

      if (!dragRef.current.active) {
        const inertia = Math.abs(dragRef.current.velocity) > 0.05 ? dragRef.current.velocity : 0;
        setOffset((prev) => prev + (reducedMotion ? 0 : 0.042 * dt) + inertia);
        dragRef.current.velocity *= 0.94;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [reducedMotion]);

  const cards = useMemo(
    () => Array.from({ length: 18 }, (_, i) => ({ ...CAROUSEL_PHOTOS[i % CAROUSEL_PHOTOS.length], key: i })),
    []
  );

  const nudge = (dir) => {
    dragRef.current.velocity = 0;
    setOffset((prev) => prev + dir * (isMobile ? 105 : 155));
  };

  return (
    <div
      ref={shellRef}
      className={`carousel-shell ${dragging ? 'is-dragging' : ''}`}
      data-testid="food-carousel"
      tabIndex={0}
      role="region"
      aria-label="Moving food photography carousel"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        dragRef.current = {
          active: true,
          startX: e.clientX,
          lastX: e.clientX,
          moved: false,
          velocity: 0,
        };
        setDragging(true);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const delta = e.clientX - dragRef.current.lastX;
        if (Math.abs(e.clientX - dragRef.current.startX) > 6) {
          dragRef.current.moved = true;
        }
        dragRef.current.lastX = e.clientX;
        dragRef.current.velocity = 0.18 * delta;
        setOffset((prev) => prev - delta);
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
        setDragging(false);
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
        setDragging(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') nudge(-1);
        if (e.key === 'ArrowRight') nudge(1);
      }}
    >
      <div className="carousel-track">
        {cards.map((card, idx) => {
          const layout = computeCardLayout(idx, offset, viewportWidth, cards.length, isMobile);
          return (
            <div
              key={card.key}
              className="food-card cursor-pointer"
              onClick={() => {
                if (!dragRef.current.moved && onSelectPhoto) {
                  onSelectPhoto(card);
                }
              }}
              style={{
                left: `calc(50% + ${layout.x - viewportWidth / 2}px)`,
                width: layout.width,
                height: layout.height,
                top: layout.y,
                zIndex: layout.zIndex,
              }}
            >
              <img decoding="async"
                src={card.src}
                alt={card.alt}
                style={{ objectPosition: card.position }}
                draggable="false"
              />
              <span className="card-detail">
                <Utensils size={13} />
              </span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="carousel-arrow left"
        aria-label="Previous food images"
        data-testid="carousel-previous-button"
        onClick={() => nudge(-1)}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        className="carousel-arrow right"
        aria-label="Next food images"
        data-testid="carousel-next-button"
        onClick={() => nudge(1)}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default function Home() {
  const { addToCart, setQuickViewItem } = useCart();

  // Seasonal Showcase State
  const [seasonalIdx, setSeasonalIdx] = useState(0);
  const currentSeasonal = SEASONAL_SPECIALS[seasonalIdx];

  // Menu Preview State
  const [activeTab, setActiveTab] = useState('breakfast');
  const [addedId, setAddedId] = useState(null);

  // Reservation Form State
  const [resForm, setResForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
  });
  const [resErrors, setResErrors] = useState({});
  const [resSubmitted, setResSubmitted] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeTabObj = HOME_MENU_TABS.find((t) => t.id === activeTab) || HOME_MENU_TABS[0];

  const previewDishes = useMemo(() => {
    const matching = MENU_ITEMS.filter((item) => activeTabObj.categories.includes(item.category));
    const prioritized = [
      ...matching.filter((i) => i.isBestseller || i.isChefSpecial),
      ...matching.filter((i) => !i.isBestseller && !i.isChefSpecial),
    ];
    return prioritized.slice(0, 6);
  }, [activeTabObj]);

  const handleQuickAdd = (item) => {
    addToCart(item, 1);
    setAddedId(item.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === item.id ? null : curr));
    }, 1500);
  };

  const handleSelectCarouselPhoto = (card) => {
    const found = MENU_ITEMS.find((item) => item.id === card.menuId);
    if (found) setQuickViewItem(found);
  };

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!resForm.name || !resForm.name.trim()) {
      errs.name = 'Please add your name';
    }
    if (!/^\+?[0-9\s-]{7,}$/.test(resForm.phone || '')) {
      errs.phone = 'Please enter a valid phone number';
    }
    const today = new Date().toISOString().split('T')[0];
    if (!resForm.date) {
      errs.date = 'Please choose a date';
    } else if (resForm.date < today) {
      errs.date = 'Please choose a future date';
    }
    if (!resForm.time) {
      errs.time = 'Please choose a time';
    }
    const guestCount = Number(resForm.guests);
    if (!resForm.guests || guestCount < 1 || guestCount > 20) {
      errs.guests = 'Choose between 1 and 20 guests';
    }

    setResErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setResSubmitted(true);
    const msg =
      `*🙏 SRI PADMAVATI RESTAURANT - TABLE RESERVATION*\n` +
      `Guest Name: ${resForm.name}\n` +
      `Phone: ${resForm.phone}\n` +
      `Date: ${resForm.date}\n` +
      `Time: ${resForm.time}\n` +
      `Guests: ${resForm.guests}\n` +
      `Kindly confirm our table. Thank you!`;
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div>
      {/* 1. HERO CANVAS WITH TOP NAV & CURVED FOOD CAROUSEL */}
      <section className="hero-canvas" id="top">
        <div className="hero-content">
          <div className="eyebrow" data-testid="hero-badge">
            <Leaf size={14} />
            <span>GOOD FOOD. GREAT MOMENTS.</span>
          </div>

          <h1 className="hero-title" data-testid="hero-headline">
            <span>Tradition on Every Plate</span>
            <span>Love in Every Bite</span>
          </h1>

          <p className="hero-copy" data-testid="hero-description">
            Discover pure sattvic South Indian flavours, royal vegetarian dining, and memorable
            moments at Sri Padmavati Restaurant in Thiruvannamalai.
          </p>

          <span className="scribble" aria-hidden="true">//</span>

          <span className="love-note" aria-hidden="true">
            Made with love
            <svg viewBox="0 0 160 72">
              <path d="M12 14 C65 3 131 24 116 62" />
              <path d="M116 62 l-13 -4 M116 62 l-3 -13" />
            </svg>
          </span>

          <span className="fresh-note" aria-hidden="true">
            Fresh &amp; delicious <Sparkles size={22} />
          </span>

          <FoodCarousel onSelectPhoto={handleSelectCarouselPhoto} />

          <div className="hero-ctas">
            <span className="ring">
              <Link
                to="/menu"
                className="green-btn hero-cta"
                data-testid="explore-menu-button"
              >
                Explore Our Menu <ArrowRight size={18} />
              </Link>
            </span>

            <button
              type="button"
              className="text-btn"
              data-testid="hero-book-table-button"
              onClick={() => scrollToSection('reservation')}
            >
              Book a Table <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. DARK FOREST GREEN SEASONAL / GIRIVALAM SPECIALS */}
      <section className="seasonal" id="specials">
        <div className="seasonal-image">
          <img loading="lazy" decoding="async" src={currentSeasonal.image} alt={currentSeasonal.name} />
        </div>

        <div className="seasonal-copy">
          <span className="kicker">SEASONAL &amp; GIRIVALAM SPECIALS</span>
          <span className="seasonal-status" data-testid="seasonal-status">
            PURE SATTVIC · THIRUVANNAMALAI
          </span>
          <h2 className="spr-heading" data-testid="seasonal-heading">
            A new reason
            <br />
            <em>to linger.</em>
          </h2>
          <p data-testid="seasonal-description">{currentSeasonal.description}</p>

          <div className="seasonal-controls">
            <button
              type="button"
              className="outline-btn"
              aria-label="Previous seasonal special"
              data-testid="seasonal-previous-button"
              onClick={() =>
                setSeasonalIdx((prev) => (prev + SEASONAL_SPECIALS.length - 1) % SEASONAL_SPECIALS.length)
              }
            >
              <ChevronLeft size={16} />
            </button>
            <span data-testid="seasonal-counter">
              0{seasonalIdx + 1} / 0{SEASONAL_SPECIALS.length}
            </span>
            <button
              type="button"
              className="outline-btn"
              aria-label="Next seasonal special"
              data-testid="seasonal-next-button"
              onClick={() => setSeasonalIdx((prev) => (prev + 1) % SEASONAL_SPECIALS.length)}
            >
              <ChevronRight size={16} />
            </button>
            <Link
              to="/girivalam"
              className="ml-3 text-xs font-semibold text-[#f7eaea] hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              View Girivalam menu <ArrowRight size={14} />
            </Link>
          </div>

          <small className="seasonal-label" data-testid="seasonal-label">
            {currentSeasonal.label} · {currentSeasonal.name}
          </small>
        </div>
      </section>

      {/* 3. MENU SECTION */}
      <section className="spr-section menu-section" id="menu">
        <div className="spr-section-head">
          <div>
            <span className="kicker">THE TABLE IS SET</span>
            <h2 className="spr-heading" data-testid="menu-heading">
              A little something
              <br />
              <em>for every mood.</em>
            </h2>
          </div>
          <p>
            Thoughtful plates, familiar flavours, and pure vegetarian recipes prepared with country
            cow ghee and zero artificial colours.
          </p>
        </div>

        <div className="category-tabs" role="tablist">
          {HOME_MENU_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? 'active' : ''}
              data-testid={`menu-category-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 my-5">
          <p className="sample-note m-0" data-testid="sample-menu-note">
            100% Pure Vegetarian · Prepared fresh with cow ghee
          </p>
          <Link
            to="/menu"
            className="text-btn text-xs"
          >
            Browse all {MENU_ITEMS.length} dishes <ArrowRight size={14} />
          </Link>
        </div>

        <div className="menu-grid">
          {previewDishes.map((dish) => {
            const isAdded = addedId === dish.id;
            return (
              <article
                key={dish.id}
                onClick={() => setQuickViewItem(dish, 'photo')}
                className="menu-card cursor-pointer"
                data-testid={`menu-card-${dish.id}`}
              >
                <div className="menu-image">
                  <img decoding="async" src={dish.image} alt={dish.name} loading="lazy" />
                </div>

                <div className="menu-card-body">
                  <div>
                    <h3 className="hover:underline">
                      {dish.name}
                    </h3>
                    <p className="line-clamp-2">{dish.description}</p>
                  </div>

                  <div className="menu-meta">
                    <strong>₹{dish.price}</strong>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuickViewItem(dish, '3d');
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#650709] bg-[#ffffff] hover:bg-[#f7eaea]/60 border border-[#650709]/15 px-2.5 py-1 rounded-full transition-colors"
                      >
                        <Box size={12} className="text-[#8c6323]" />
                        <span>3D View</span>
                      </button>
                      <button
                        type="button"
                        className="small-order"
                        data-testid={`menu-order-${dish.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickAdd(dish);
                        }}
                      >
                        {isAdded ? (
                          <>
                            Added <Check size={14} />
                          </>
                        ) : (
                          <>
                            Add to Order <Plus size={14} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. OUR STORY SECTION */}
      <section className="spr-section story-section" id="story">
        <div className="story-image">
          <img loading="lazy" decoding="async"
            src="/images/Ambience/WhatsApp%20Image%202026-11-30%20at%2011.30.36%20AM.webp"
            alt="Sri Padmavati Restaurant dining table at @SREYA PALACE, Tiruvannamalai"
          />
        </div>

        <div className="story-copy">
          <span className="kicker">OUR STORY</span>
          <h2 className="spr-heading" data-testid="story-heading">
            Serving Taste,
            <br />
            <em>Tradition &amp; Trust.</em>
          </h2>
          <p data-testid="story-description">
            Located on the Ground Floor at @SREYA PALACE in Gandhinagar, Tiruvannamalai, Sri Padmavati Restaurant
            brings pilgrims, families, and travellers together over pure vegetarian food prepared
            with no artificial colours and no Ajinomoto.
          </p>

          <div className="story-rule">
            <span>01</span>
            <span>Flavour · Hospitality · Togetherness</span>
          </div>

          <div className="mt-7">
            <Link to="/about" className="text-btn">
              Read our full story <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. GALLERY MOSAIC SECTION */}
      <section className="spr-section gallery-section" id="gallery">
        <div className="spr-section-head">
          <div>
            <span className="kicker">FROM OUR KITCHEN</span>
            <h2 className="spr-heading" data-testid="gallery-heading">
              Gather around
              <br />
              <em>the good stuff.</em>
            </h2>
          </div>
          <div>
            <p className="text-[#686a63] text-sm leading-relaxed max-w-[310px] mb-3">
              A glimpse of the colour, craft and comfort behind every table at Sri Padmavati Restaurant.
            </p>
            <Link to="/gallery" className="text-btn text-xs">
              View full gallery <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="gallery-grid">
          {GALLERY_MOSAIC.map((item, idx) => (
            <Link
              key={item.src}
              to="/gallery"
              className={`gallery-item gallery-${idx + 1}`}
            >
              <img decoding="async" src={item.src} alt={item.alt} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>

      {/* 5B. SREYA PALACE GROUND FLOOR VENUE & HOTEL STAY */}
      <SreyaPalaceShowcase />

      {/* 6. RESERVATION SECTION */}
      <section className="spr-section reservation" id="reservation">
        <div className="reservation-intro">
          <span className="kicker">MAKE IT A MOMENT</span>
          <h2 className="spr-heading" data-testid="reservation-heading">
            Save a seat
            <br />
            <em>for something special.</em>
          </h2>
          <p>
            Tell us when you plan to visit Thiruvannamalai. Your table request will open directly on
            WhatsApp with our dining desk for quick confirmation.
          </p>
        </div>

        <form
          className="reservation-form"
          onSubmit={handleReservationSubmit}
          noValidate
          data-testid="reservation-form"
        >
          <label className={resErrors.name ? 'has-error' : ''}>
            Your name
            <input
              name="name"
              type="text"
              placeholder="e.g. Karthik Subramanian"
              value={resForm.name}
              onChange={(e) => setResForm({ ...resForm, name: e.target.value })}
              data-testid="reservation-name-input"
            />
            {resErrors.name && <small>{resErrors.name}</small>}
          </label>

          <label className={resErrors.phone ? 'has-error' : ''}>
            Phone number
            <input
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={resForm.phone}
              onChange={(e) => setResForm({ ...resForm, phone: e.target.value })}
              data-testid="reservation-phone-input"
            />
            {resErrors.phone && <small>{resErrors.phone}</small>}
          </label>

          <label className={resErrors.date ? 'has-error' : ''}>
            Date
            <input
              name="date"
              type="date"
              value={resForm.date}
              onChange={(e) => setResForm({ ...resForm, date: e.target.value })}
              data-testid="reservation-date-input"
            />
            {resErrors.date && <small>{resErrors.date}</small>}
          </label>

          <label className={resErrors.time ? 'has-error' : ''}>
            Time
            <input
              name="time"
              type="time"
              value={resForm.time}
              onChange={(e) => setResForm({ ...resForm, time: e.target.value })}
              data-testid="reservation-time-input"
            />
            {resErrors.time && <small>{resErrors.time}</small>}
          </label>

          <label className={resErrors.guests ? 'has-error' : ''}>
            Guests (1–20)
            <input
              name="guests"
              type="number"
              min={1}
              max={20}
              placeholder="4"
              value={resForm.guests}
              onChange={(e) => setResForm({ ...resForm, guests: e.target.value })}
              data-testid="reservation-guests-input"
            />
            {resErrors.guests && <small>{resErrors.guests}</small>}
          </label>

          <button
            type="submit"
            className="green-btn submit-btn"
            data-testid="reservation-submit-button"
          >
            Request a Table <ArrowRight size={18} />
          </button>

          {resSubmitted && (
            <div className="confirmation" data-testid="reservation-confirmation">
              <Leaf size={18} className="shrink-0 mt-0.5" />
              <span>
                Thanks — your table request has been prepared for WhatsApp confirmation with Sri
                Padmavati Restaurant.
              </span>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
