'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Bot, Headphones, MessageCircle, X } from 'lucide-react';
import { PHONE } from '@/lib/seo/constants';
import ChatConcierge from '@/components/ChatConcierge';

declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      minimize?: () => void;
      hideWidget?: () => void;
      showWidget?: () => void;
      onLoad?: () => void;
      isChatMaximized?: () => boolean;
    };
  }
}

const WHATSAPP_MESSAGE =
  'Hi Engraving Nation! I am interested in a custom build for my vehicle. Can you help?';

const SCROLL_SHOW_THRESHOLD = 400;

export default function HybridChat() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = `https://wa.me/${PHONE.e164Digits}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > SCROLL_SHOW_THRESHOLD);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const openLiveChat = () => {
    setMenuOpen(false);
    const api = window.Tawk_API;
    if (!api) return;
    api.showWidget?.();
    api.maximize?.();
  };

  const openAiChat = () => {
    setMenuOpen(false);
    setAiOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div
        ref={rootRef}
        className="fixed bottom-24 right-5 z-50 flex items-center gap-3 md:bottom-8 md:right-6"
      >
        {showBackToTop && !aiOpen && (
          <button
            type="button"
            onClick={scrollToTop}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-zinc-900/95 text-white shadow-2xl backdrop-blur-xl transition-transform duration-300 hover:scale-105 hover:border-brand-gold/40 hover:text-brand-gold"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </button>
        )}

        {!aiOpen && (
          <div className="relative">
            {menuOpen && (
              <div
                className="absolute bottom-16 right-0 mb-1 w-56 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl backdrop-blur-xl animate-fade-in"
                role="menu"
                aria-label="Chat options"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm text-white transition-colors hover:bg-white/5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle size={18} />
                  </span>
                  <span className="font-semibold tracking-wide">WhatsApp</span>
                </a>

                <button
                  type="button"
                  role="menuitem"
                  onClick={openLiveChat}
                  className="flex w-full items-center gap-3 border-t border-white/5 px-4 py-3.5 text-left text-sm text-white transition-colors hover:bg-white/5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-500 text-white">
                    <Headphones size={18} />
                  </span>
                  <span className="font-semibold tracking-wide">Live Chat</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={openAiChat}
                  className="flex w-full items-center gap-3 border-t border-white/5 px-4 py-3.5 text-left text-sm text-white transition-colors hover:bg-white/5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gold text-black">
                    <Bot size={18} />
                  </span>
                  <span className="font-semibold tracking-wide">AI Live Chat</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-black shadow-2xl transition-transform duration-300 hover:scale-105"
              aria-label={menuOpen ? 'Close chat options' : 'Open chat options'}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              {menuOpen ? <X size={26} /> : <MessageCircle size={26} />}
            </button>
          </div>
        )}
      </div>

      <ChatConcierge
        isOpen={aiOpen}
        onClose={() => setAiOpen(false)}
        hideFab
      />
    </>
  );
}
