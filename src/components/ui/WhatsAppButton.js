"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronRight,
  Home,
  Droplets,
  Snowflake,
} from "lucide-react";

const WHATSAPP_NUMBER = "919324516326";

const INQUIRY_OPTIONS = [
  {
    id: "home-dehumidifier",
    label: "Home Dehumidifiers",
    message: "Hello AMFAH, I would like to inquire about Home Dehumidifiers.",
  },
  {
    id: "industrial-dehumidifier",
    label: "Commercial / Industrial Dehumidifiers",
    message: "Hello AMFAH, I would like to inquire about Commercial & Industrial Dehumidifiers.",
  },
  {
    id: "portable-ac",
    label: "Portable AC",
    message: "Hello AMFAH, I would like to inquire about Portable ACs.",
  },
];

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappWrapperRef = useRef(null);
  const callUrl = `tel:+${WHATSAPP_NUMBER}`;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (whatsappWrapperRef.current && !whatsappWrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 ${isOpen ? "z-[70]" : "z-50"
        } flex flex-col gap-3 md:gap-4 items-end`}
    >
      {/* Phone Call Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        className="flex items-center group relative"
      >
        {/* Tooltip */}
        <span className="absolute right-16 bg-brand-navy text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-brand-border/20 font-display">
          Call Us
        </span>

        {/* Call Button */}
        <a
          href={callUrl}
          className="relative flex items-center justify-center w-11 h-11 md:w-14 md:h-14 bg-[#1251a0] hover:bg-[#0e3f7c] rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:rotate-6"
          aria-label="Call AMFAH Support"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6 fill-none stroke-white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
      </motion.div>

      {/* WhatsApp Button & Product Inquiry Popup */}
      <div ref={whatsappWrapperRef} className="relative flex items-center">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="absolute bottom-14 md:bottom-[68px] right-0 w-[275px] sm:w-[280px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-400 overflow-hidden origin-bottom-right"
              role="dialog"
              aria-label="Choose product category for WhatsApp inquiry"
            >
              {/* Compact Popup Header */}
              <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-display font-bold text-xs sm:text-sm leading-tight">
                    Select a product for your inquiry
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Close WhatsApp options"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Product Category Options */}
              <div className="p-2 max-h-[min(360px,calc(100vh-140px))] overflow-y-auto space-y-1 bg-slate-50/60">
                {INQUIRY_OPTIONS.map((option) => {
                  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    option.message
                  )}`;

                  return (
                    <a
                      key={option.id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between gap-2.5 p-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 transition-all group/opt cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="min-w-0">
                          <p className="font-display font-bold text-xs text-brand-navy group-hover/opt:text-[#075E54] truncate">
                            {option.label}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover/opt:text-[#075E54] group-hover/opt:translate-x-0.5 transition-all shrink-0" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5, type: "spring", stiffness: 260, damping: 20 }}
          className="flex items-center group relative"
        >
          {/* Tooltip (hidden when popup is open) */}
          {!isOpen && (
            <span className="absolute right-16 bg-brand-navy text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-brand-border/20 font-display">
              Chat with Us
            </span>
          )}

          {/* WhatsApp Launcher Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`relative flex items-center justify-center w-11 h-11 md:w-14 md:h-14 bg-[#25D366] hover:bg-[#20ba59] rounded-full shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer ${isOpen ? "ring-4 ring-emerald-200 scale-105" : "hover:-rotate-6"
              }`}
            aria-label="Contact AMFAH on WhatsApp"
            aria-expanded={isOpen}
          >
            <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] md:w-7 md:h-7 fill-white">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.638 1.955 14.162.93 11.536.93c-5.445 0-9.87 4.373-9.874 9.8.001 2.019.541 3.99 1.565 5.739l-.991 3.621 3.712-.974zm10.222-6.551c-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.568-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            </svg>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
