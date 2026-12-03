"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "@/components/ui/AppLink";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const slides = [
  {
    type: "banner_products",
    title: "Air Purifier with dehumidifier",
    subtitle: "Combat Mumbai’s AQI and Humidity with Our Air Purifier + Dehumidifier Range, Featuring Triple-Layer HEPA Filtration",
    bgImage: "/banner/banner_products.png",
    buttonText: "know more",
    buttonLink: "/air-purifiers",
    align: "left",
  },
  {
    title: "PORTABLE AC (HOT & COLD)",
    specification: "AMFAH AMF-PDAC-18HC, 1.5 Ton Hot & Cold Portable Air Conditioner | Heating & Cooling, Dehumidifier | Energy Efficient Mobile AC with Adjustable Vent,\n Auto Shut Off & Overheat Protection",
    amazonReviews: {
      rating: "5.0 out of 5",
      totalRatings: "3 global ratings",
    },
    subtitle: "Stay Comfortable All Year Round with Summer Cooling & Winter Heating Without Permanent Installation",
    image: "/products/AMF-pdac-18HC(1).png",
    imageScale: "scale-105 sm:scale-105 md:scale-110 lg:scale-115",
    buttonText: "View On Amazon",
    buttonLink: "https://www.amazon.in/AMFAH-AMF-PDAC-18HC-Dehumidifier-Purification-Protection/dp/B0HRVF9DZS/ref=sr_1_4?crid=3SQ2UQTY9HYBE&dib=eyJ2IjoiMSJ9.fLrygR7P7Py8yoG2uSxAUg0W_K1Vvwe_EmNq9i7Lx2wi5Qmgd0b_ihoM6jDDlB7HHjOgetw4bRTvFlpCPQ0fPyt2_Jyfy_EheBsELCXiwe7GbEEuKfZLsMjUGP53o6cTx965XJvFAzCw57oKJYsYFZBs3_QLmP-sPJ-3BndYXWYIF28uWw6f_FvyTs2cu8JDoZVAk-bvQPHicVHl8aDeRha0YKMX9zDb24gnfH674-w.vSAK8Yb5XD6cTqdv72Bb6V4hwqgYbcv0ztGgh0N6LMs&dib_tag=se&keywords=portable+ac+hot+and+cold&qid=1795265288&sprefix=portable+ac+hot+and+cold%2Caps%2C426&sr=8-4",
    buttonClass: "bg-[#FFCE12] text-slate-900 font-bold hover:bg-[#e5b80b]",
    align: "left", // Text left, Image right
  },
  {
    title: "HOME DEHUMIDIFIERS",
    specification: "Amfah Domestic Dehumidifier + Air\nPurification With Triple Layer Hepa Filter",
    subtitle: "Protect Your Family from Excess Humidity and Indoor Air Discomfort",
    image: "/products/amf-50d-a (3).png",
    buttonText: "know more",
    buttonLink: "/home-dehumidifiers",
    align: "left", // Text left, Image right
  },
  {
    title: "COMMERCIAL DEHUMIDIFIER",
    specification: "Amfah Commercial Dehumidifier With Air\nPurification - Italian Series",
    subtitle: "Control Humidity and Keep Your Business Running at Its Best",
    image: "/products/seccoprof-30p(4).png",
    buttonText: "know more",
    buttonLink: "/commercial-dehumidifiers",
    align: "left", // Text left, Image right
  },
  {
    title: "INDUSTRIAL DEHUMIDIFIERS",
    specification: "Amfah Industrial Dehumidifier With Air\nPurification - Premium Series",
    subtitle: "Protect Products, Equipment, and Processes from Excess Moisture",
    image: "/products/amf-138dmp (2).png",
    buttonText: "know more",
    buttonLink: "/industrial-dehumidifiers",
    align: "right", // Image left, Text right
  },
  {
    title: "CEILING DEHUMIDIFIER",
    subtitle: "Save Space While Keeping Your Environment Dry and Comfortable",
    image: "/banner/banner3.png",
    buttonText: "know more",
    buttonLink: "/ceiling-dehumidifiers",
    align: "right", // Image left, Text right
  },
  {
    type: "clienteles",
    image: "/banner/clientele.jpeg",
    alt: "Our Esteemed Clients & Key Industry Sectors for AMFAH Air Quality & Humidity Solutions",
  },
  {
    type: "advocacy",
    bgImage: "/banner/40to60.jpg",
    text: "Take action and join me in the fight against respiratory infections! Relative humidity of 40-60% in buildings will reduce respiratory infections and save lives.",
    signatureImage: "/banner/dr-taylor-signature.webp",
    signatureAuthor: "Dr. Stephanie Taylor (Harvard Medical School Alumna)"
  }
];

// Uniform fixed height across all homepage banners to eliminate layout jumping across slides
const HERO_HEIGHT_CLASSES = "h-[350px] sm:h-[400px] md:h-[460px] lg:h-[520px]";
const CONTAINER_CLASSES = "relative z-20 w-full h-full max-w-8xl mx-auto px-4 md:px-6 lg:px-8 xl:px-12 pt-5 pb-10 sm:pt-7 sm:pb-12 md:py-10 flex items-center";

function renderReviewStars(ratingText, sizeClass) {
  const filledCount = Math.min(5, Math.max(0, Math.round(parseFloat(ratingText) || 0)));
  return Array.from({ length: 5 }, (_, idx) => (
    <Star
      key={idx}
      className={`${sizeClass} text-[#DE7921] ${idx < filledCount ? "fill-[#DE7921]" : ""}`}
    />
  ));
}

function SlideContent({ slide }) {
  if (slide.type === "banner_products") {
    return (
      <div className="w-full h-full relative flex items-center">
        {/* Full-bleed edge-to-edge background covering exact section height */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <Image
            src={slide.bgImage}
            alt={slide.title}
            fill
            priority
            className="object-cover object-right-bottom sm:object-[80%_bottom] md:object-bottom"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent sm:from-white/90 sm:via-white/60 sm:to-transparent lg:from-white/80 lg:via-white/35 lg:to-transparent z-10 w-full sm:w-[75%] md:w-[65%] lg:w-[55%]" />
        </div>

        <div className={CONTAINER_CLASSES}>
          <div className="w-full grid grid-cols-12 gap-4 lg:gap-0 items-center">
            <div className="col-span-7 lg:col-span-5 lg:order-1 order-1 pl-1 sm:pl-4 flex flex-col justify-center text-left space-y-1.5 sm:space-y-4 md:space-y-5">
              <h2 className="font-display font-bold text-lg sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px] tracking-tight text-[#1251a0] leading-tight select-none">
                {slide.title}
              </h2>
              <p className="font-sans italic text-[10px] sm:text-xs md:text-sm lg:text-lg text-[#475569]/80 select-none max-w-xl">
                {slide.subtitle}
              </p>
              <div className="pt-0.5 sm:pt-2">
                <Link
                  href={slide.buttonLink}
                  prefetch={false}
                  className="inline-block px-3.5 py-1 sm:px-8 sm:py-3 font-sans text-[10px] sm:text-sm rounded-full shadow-sm active:scale-[0.98] transition-all duration-300 cursor-pointer bg-[#d41124] text-white font-medium hover:bg-[#1251a0]"
                >
                  {slide.buttonText}
                </Link>
              </div>
            </div>
            <div className="col-span-5 lg:col-span-5 lg:col-start-8 lg:order-2 order-2 pointer-events-none select-none" />
          </div>
        </div>
      </div>
    );
  }

  if (slide.type === "advocacy") {
    return (
      <div className="w-full h-full relative flex items-center">
        {/* Background Image covering exact full height cleanly */}
        <div className="absolute inset-0 md:right-[24%] lg:right-[22%] z-0 pointer-events-none select-none">
          <Image
            src={slide.bgImage}
            alt="Advocacy Background"
            fill
            className="object-cover opacity-85 z-0"
            style={{ objectPosition: "95% top" }}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-gray-light via-brand-gray-light/80 to-transparent z-10" />
        </div>

        {/* Tablet/Desktop Right Partners Panel Box Container (Full Height & Edge-to-Edge) */}
        <div className="hidden md:flex absolute inset-y-0 right-0 md:w-[24%] lg:w-[22%] z-10 bg-slate-50 border-l border-slate-200/80 p-5 lg:p-6 flex-col justify-center items-center">
          <h3 className="text-xs sm:text-sm font-bold text-[#1251a0] uppercase tracking-wider mb-5 text-center select-none">
            Our Partner
          </h3>
          <div className="hover:scale-105 transition-transform duration-300">
            <div className="relative w-24 lg:w-34 h-16 lg:h-24">
              <Image
                src="/images/amfah-logo.png"
                alt="amfah logo"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className={CONTAINER_CLASSES}>
          <div className="w-full md:w-[76%] lg:w-[78%] flex flex-col items-center justify-center text-center space-y-1.5 sm:space-y-3 md:space-y-4 px-2 sm:px-4">
            <h3 className="font-display italic font-medium text-[11px] sm:text-base md:text-lg lg:text-2xl text-brand-navy leading-snug sm:leading-relaxed max-w-xl mx-auto select-none">
              &ldquo;{slide.text}&rdquo;
            </h3>

            {/* Signature Area */}
            <div className="flex flex-col items-center">
              <div className="relative w-[55px] sm:w-[110px] md:w-[130px] h-[18px] sm:h-[34px] md:h-[42px] mb-0.5 opacity-[0.95]">
                <Image
                  src={slide.signatureImage}
                  alt="Signature"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-[8px] sm:text-[9px] uppercase font-bold tracking-widest text-[#475569] font-display select-none">
                {slide.signatureAuthor}
              </span>
            </div>

            {/* Research Partner Logo & Text */}
            <div className="flex flex-col items-center pt-1.5 sm:pt-3 border-t border-[#1251a0]/10 select-none">
              <span className="text-[8px] sm:text-[10px] uppercase font-extrabold tracking-widest text-[#475569]/90 font-display mb-0.5 sm:mb-1">
                Research Partner
              </span>
              <a
                href="https://40to60rh.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block hover:scale-105 active:scale-98 transition-all duration-300 pointer-events-auto w-[72px] sm:w-[130px] md:w-[155px] h-[26px] sm:h-[48px] md:h-[60px]"
              >
                <Image
                  src="/banner/40to60rh-logo.webp"
                  alt="40to60rh Logo"
                  fill
                  className="object-contain"
                />
              </a>
            </div>

            {/* Mobile Only Horizontal Partner Strip */}
            <div className="flex md:hidden bg-slate-50/95 border border-slate-200 px-4 py-1.5 sm:py-2 rounded-lg items-center justify-center gap-3 w-auto mt-1">
              <h3 className="text-[10px] sm:text-xs font-bold text-[#1251a0] uppercase tracking-wider select-none">
                Our Partner
              </h3>
              <div className="h-4 w-px bg-slate-200" />
              <div className="relative w-[50px] sm:w-[65px] h-[22px] sm:h-[28px]">
                <Image
                  src="/images/amfah-logo.png"
                  alt="amfah logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slide.type === "clienteles") {
    return (
      <div className="w-full h-full relative flex items-center">
        <div className={`${CONTAINER_CLASSES} flex-col justify-center select-none`}>
          <div className="w-full text-center mb-2 sm:mb-4">
            <h2 className="font-display font-bold text-xs sm:text-base md:text-xl lg:text-2xl text-[#1251a0] tracking-tight">
              Our Esteemed Clients & Key Industry Sectors for AMFAH Air Quality & Humidity Solutions
            </h2>
          </div>

          <div className="relative w-full max-w-5xl h-[195px] sm:h-[250px] md:h-[300px] lg:h-[360px] flex items-center justify-center">
            <Image
              src={slide.image}
              alt={slide.alt || "Our Esteemed Clients & Key Industry Sectors"}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>
        </div>
      </div>
    );
  }

  // Standard Product Banner Slide
  return (
    <div className="w-full h-full relative flex items-center">
      <div className={CONTAINER_CLASSES}>
        <div className="w-full grid grid-cols-12 gap-3 sm:gap-4 lg:gap-0 items-center">
          {/* Text Column */}
          <div
            className={`col-span-7 flex flex-col justify-center text-left space-y-1.5 sm:space-y-3 md:space-y-4 lg:space-y-5 ${
              slide.align === "right"
                ? "lg:col-span-5 lg:col-start-8 lg:order-2 order-2"
                : "lg:col-span-5 lg:order-1 order-1 pl-1 sm:pl-4"
            }`}
          >
            <h2 className="font-display font-bold text-base sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px] tracking-tight text-[#1251a0] leading-tight select-none">
              {slide.title}
            </h2>

            {slide.specification && (
              <p className="font-sans font-bold text-[10px] sm:text-xs md:text-base lg:text-lg xl:text-xl text-[#d41124] leading-snug select-none">
                {slide.specification.split("\n").map((line, idx) => (
                  <span key={idx} className="inline md:block">
                    {idx > 0 ? (
                      <>
                        <span className="md:hidden"> </span>
                        {line.trim()}
                      </>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </p>
            )}

            {slide.price ? (
              <div className="flex items-baseline gap-1.5 sm:gap-3 select-none flex-wrap font-sans pt-0.5 sm:pt-1">
                <span className="text-lg sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 flex items-start tracking-tight">
                  <span className="text-xs sm:text-base md:text-lg font-semibold mr-0.5 mt-0.5">₹</span>
                  <span>{slide.price.current}</span>
                </span>
                <span className="text-[10px] sm:text-sm md:text-base text-slate-500 font-medium">
                  M.R.P: <span className="line-through">₹{slide.price.mrp}</span>
                </span>
                <span className="text-[10px] sm:text-sm md:text-base text-slate-700 font-semibold">
                  ({slide.price.discount})
                </span>
              </div>
            ) : (
              <p className="font-sans italic text-[10px] sm:text-xs md:text-sm lg:text-lg text-[#475569]/80 select-none">
                {slide.subtitle}
              </p>
            )}

            <div className="pt-0.5 sm:pt-2">
              {slide.buttonLink?.startsWith("http") ? (
                <a
                  href={slide.buttonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block px-3.5 py-1 sm:px-8 sm:py-3 font-sans text-[10px] sm:text-sm rounded-full shadow-sm active:scale-[0.98] transition-all duration-300 cursor-pointer ${
                    slide.buttonClass || "bg-[#d41124] text-white font-medium hover:bg-[#1251a0]"
                  }`}
                >
                  {slide.buttonText}
                </a>
              ) : (
                <Link
                  href={slide.buttonLink}
                  prefetch={false}
                  className={`inline-block px-3.5 py-1 sm:px-8 sm:py-3 font-sans text-[10px] sm:text-sm rounded-full shadow-sm active:scale-[0.98] transition-all duration-300 cursor-pointer ${
                    slide.buttonClass || "bg-[#d41124] text-white font-medium hover:bg-[#1251a0]"
                  }`}
                >
                  {slide.buttonText}
                </Link>
              )}
            </div>
          </div>

          {/* Uniform Image Showcase Container */}
          <div
            className={`col-span-5 flex flex-col items-center justify-center w-full ${
              slide.align === "right"
                ? "lg:col-span-5 lg:order-1 order-1"
                : "lg:col-span-5 lg:col-start-8 lg:order-2 order-2"
            }`}
          >
            <div className="relative w-full max-w-[190px] sm:max-w-[300px] md:max-w-[420px] lg:max-w-[540px] h-[155px] sm:h-[235px] md:h-[300px] lg:h-[365px] flex items-center justify-center select-none">
              {slide.badge && (
                <div className="absolute -top-2 sm:top-2 right-0 sm:right-10 z-20 pointer-events-auto">
                  <div className="bg-[#0F1111] text-white text-[7.5px] sm:text-[11px] md:text-xs font-sans font-bold px-1.5 sm:px-4 py-0.5 sm:py-2 rounded-xs sm:rounded-sm shadow-md flex items-center gap-1 border border-white/10 tracking-wide whitespace-nowrap">
                    <span>{slide.badge}</span>
                  </div>
                </div>
              )}

              {/* Desktop / Tablet Floating Review Card */}
              {slide.amazonReviews && (
                <div className="hidden sm:flex absolute -left-4 md:-left-10 lg:-left-20 top-1/2 -translate-y-1/2 z-20 pointer-events-auto bg-white/95 backdrop-blur-md px-3 py-2 sm:px-5 sm:py-3.5 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-md sm:shadow-lg flex-col items-start select-none">
                  <div className="relative w-16 sm:w-26 h-4 sm:h-8 mb-1">
                    <Image
                      src="/images/amazon-logo.png"
                      alt="Amazon Logo"
                      fill
                      className="object-contain object-left"
                      priority
                    />
                  </div>

                  <span className="font-bold text-slate-900 text-xs sm:text-sm font-sans tracking-tight mb-1 whitespace-nowrap leading-tight">
                    Customer reviews
                  </span>

                  <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5 whitespace-nowrap">
                    <div className="flex items-center text-[#DE7921]">
                      {renderReviewStars(slide.amazonReviews.rating, "w-3.5 h-3.5 sm:w-4 sm:h-4")}
                    </div>
                    <span className="font-bold text-slate-900 text-xs sm:text-sm font-sans ml-0.5">
                      {slide.amazonReviews.rating}
                    </span>
                  </div>

                  <span className="text-[10px] sm:text-xs text-slate-500 font-sans whitespace-nowrap leading-none">
                    {slide.amazonReviews.totalRatings}
                  </span>
                </div>
              )}

              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className={`object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)] ${
                  slide.imageScale || "scale-100"
                }`}
                sizes="(max-width: 768px) 100vw, 650px"
              />
            </div>

            {/* Mobile Review Badge */}
            {slide.amazonReviews && (
              <div className="flex sm:hidden mt-1.5 z-20 pointer-events-auto bg-white/95 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-200/90 shadow-xs flex-col items-center select-none w-full max-w-[135px]">
                <div className="relative w-16 h-4 mb-0.5">
                  <Image
                    src="/images/amazon-logo.png"
                    alt="Amazon Logo"
                    fill
                    className="object-contain object-center"
                    priority
                  />
                </div>

                <div className="flex items-center gap-0.5 whitespace-nowrap">
                  <div className="flex items-center text-[#DE7921]">
                    {renderReviewStars(slide.amazonReviews.rating, "w-2.5 h-2.5")}
                  </div>
                  <span className="font-bold text-slate-900 text-[9px] font-sans ml-0.5">
                    {slide.amazonReviews.rating}
                  </span>
                </div>

                <span className="text-[7.5px] text-slate-500 font-sans whitespace-nowrap leading-none mt-0.5">
                  {slide.amazonReviews.totalRatings}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewHero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const mouseStartRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const resetTimer = () => {
    setResetTrigger((prev) => prev + 1);
  };

  const handleManualNext = () => {
    resetTimer();
    handleNext();
  };

  const handleManualPrev = () => {
    resetTimer();
    handlePrev();
  };

  const handleManualDotClick = (index) => {
    resetTimer();
    handleDotClick(index);
  };

  const triggerSwipe = (deltaX, deltaY, minDistance = 40) => {
    if (Math.abs(deltaX) >= minDistance && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        handleManualNext();
      } else {
        handleManualPrev();
      }
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active || e.changedTouches.length === 0) return;
    const deltaX = touchStartRef.current.x - e.changedTouches[0].clientX;
    const deltaY = touchStartRef.current.y - e.changedTouches[0].clientY;
    touchStartRef.current.active = false;
    triggerSwipe(deltaX, deltaY, 40);
  };

  const handleTouchCancel = () => {
    touchStartRef.current.active = false;
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0 || e.target.closest("a, button")) return;
    mouseStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      active: true,
    };
  };

  const handleMouseUp = (e) => {
    if (!mouseStartRef.current.active) return;
    const deltaX = mouseStartRef.current.x - e.clientX;
    const deltaY = mouseStartRef.current.y - e.clientY;
    mouseStartRef.current.active = false;
    triggerSwipe(deltaX, deltaY, 45);
  };

  // Auto-play cycling every 5 seconds
  useEffect(() => {
    if (!isMounted || isHovered) return;

    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, resetTrigger, isMounted]);

  if (!isMounted) {
    return (
      <section className={`relative w-full ${HERO_HEIGHT_CLASSES} overflow-hidden bg-brand-gray-light border-b border-brand-border/40`}>
        {/* Hidden preloader for all slide images to prevent late popping */}
        <div className="hidden" aria-hidden="true">
          {slides.map((slide, idx) => (
            <Image
              key={`preload-static-${idx}`}
              src={slide.bgImage || slide.image}
              alt="preload"
              width={10}
              height={10}
              priority
            />
          ))}
        </div>
        <SlideContent slide={slides[0]} />
      </section>
    );
  }

  // Premium animation variants for the sliding banner contents
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  return (
    <section
      className={`relative w-full ${HERO_HEIGHT_CLASSES} overflow-hidden bg-brand-gray-light border-b border-brand-border/40 group touch-pan-y select-none`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseStartRef.current.active = false;
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Hidden preloader for all slide images to prevent late popping */}
      <div className="hidden" aria-hidden="true">
        {slides.map((slide, idx) => (
          <Image
            key={`preload-${idx}`}
            src={slide.bgImage || slide.image}
            alt="preload"
            width={10}
            height={10}
            priority
          />
        ))}
      </div>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="w-full h-full"
        >
          <SlideContent slide={slides[currentIndex]} />
        </motion.div>
      </AnimatePresence>

      {/* Manual Arrow Controls */}
      <button
        onClick={handleManualPrev}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/70 hover:bg-white border border-[#e2e8f0]/80 text-[#1251a0] items-center justify-center opacity-0 md:group-hover:opacity-100 lg:opacity-100 transition-opacity duration-300 shadow-xs cursor-pointer z-30 hover:scale-105 active:scale-95"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={handleManualNext}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/70 hover:bg-white border border-[#e2e8f0]/80 text-[#1251a0] items-center justify-center opacity-0 md:group-hover:opacity-100 lg:opacity-100 transition-opacity duration-300 shadow-xs cursor-pointer z-30 hover:scale-105 active:scale-95"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Pagination Status Indicators Bottom Dot Bar */}
      <div className="absolute bottom-3 sm:bottom-5 left-0 right-0 flex justify-center items-center gap-2 sm:gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleManualDotClick(index)}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === index
                ? "w-4 sm:w-6 bg-[#1251a0]"
                : "w-1.5 sm:w-2 bg-[#1251a0]/25 hover:bg-[#1251a0]/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
