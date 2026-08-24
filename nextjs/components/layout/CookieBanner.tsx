'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock } from 'lucide-react';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('apex-cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('apex-cookie-consent', 'necessary-only');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[90] glass-dark border-t border-[var(--border)] p-4"
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <Lock className="w-5 h-5 text-[var(--accent)] flex-shrink-0" />
              <p className="text-sm text-[var(--text-secondary)] font-[var(--body-font)]">
                We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies.
              </p>
            </div>
            <button onClick={handleAccept} className="btn-brand px-6 py-2 text-sm whitespace-nowrap">
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
