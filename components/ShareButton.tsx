'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Link2, Check, Twitter, Linkedin, Mail } from 'lucide-react';

interface ShareButtonProps {
  title?: string;
  description?: string;
  url?: string;
  locale?: 'de' | 'en';
}

export default function ShareButton({
  title = 'Saimôr – OS, MÔRA und souveräne KI-Systeme',
  description = 'Saimôr verbindet digitalen Arbeitsraum, Daten und KI zu einem System, das Kontext behält.',
  url,
  locale = 'de',
}: ShareButtonProps) {
  const pathname = usePathname();
  const [manual, setManual] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentUrl(url || new URL(pathname || '/', window.location.origin).href);
    setIsOpen(false);
  }, [url, pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (!isOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuRef.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [isOpen]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setManual(true);
    }
  };

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url: currentUrl,
        });
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) setIsOpen(true);
      }
    } else {
      setIsOpen(value => !value);
    }
  };

  const shareLinks = [
    {
      name: locale === 'de' ? 'Link kopieren' : 'Copy link',
      icon: copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Link2 className="w-4 h-4" />,
      action: copyToClipboard,
      highlight: copied,
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-4 h-4" />,
      action: () => {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
          '_blank',
          'width=600,height=400',
        );
      },
    },
    {
      name: 'Twitter / X',
      icon: <Twitter className="w-4 h-4" />,
      action: () => {
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(currentUrl)}`,
          '_blank',
          'width=600,height=400',
        );
      },
    },
    {
      name: 'Email',
      icon: <Mail className="w-4 h-4" />,
      action: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${description}\n\n${currentUrl}`)}`;
      },
    },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <motion.button
        aria-expanded={isOpen} onClick={shareNative}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Share2 className="w-4 h-4" />
        <span className="text-sm font-medium">{locale === 'de' ? 'Teilen' : 'Share'}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-full mb-2 left-0 w-48 z-20"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            <div
              className="overflow-hidden shadow-xl"
              style={{
                background: '#fff3e7', borderRadius: 'var(--org-card)', padding: '12px 8px', color: '#36243f',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {manual && <input readOnly aria-label={locale==='de'?'Link zum Kopieren':'Link to copy'} className="w-full rounded-full px-3 py-2" value={currentUrl} onFocus={e=>e.target.select()} />}
              {shareLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  onClick={() => {
                    link.action();
                    if (link.name !== (locale === 'de' ? 'Link kopieren' : 'Copy link')) {
                      setIsOpen(false);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    link.highlight
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'hover:bg-white/5 text-white/70 hover:text-white'
                  } ${i !== shareLinks.length - 1 ? 'border-b border-white/5' : ''}`}
                  whileHover={{ x: 2 }}
                >
                  {link.icon}
                  <span className="text-sm">{link.name}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FloatingShareButton(props: ShareButtonProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.div
          className="fixed bottom-24 right-6 z-[9995]"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
        >
          <ShareButton {...props} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
