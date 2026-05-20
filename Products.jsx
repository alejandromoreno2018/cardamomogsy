@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply bg-cream font-body text-moss-900;
    font-feature-settings: 'liga' 1, 'kern' 1;
  }

  * {
    box-sizing: border-box;
  }

  ::selection {
    @apply bg-moss-200 text-moss-900;
  }

  ::-webkit-scrollbar {
    width: 5px;
  }

  ::-webkit-scrollbar-track {
    @apply bg-parchment;
  }

  ::-webkit-scrollbar-thumb {
    @apply bg-moss-400 rounded-full;
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center gap-2 bg-moss-700 text-cream px-7 py-3.5 rounded-full font-body font-500 text-sm tracking-wide transition-all duration-300 hover:bg-moss-800 hover:shadow-lg hover:shadow-moss-900/20 active:scale-95;
  }

  .btn-secondary {
    @apply inline-flex items-center gap-2 border border-moss-700 text-moss-700 px-7 py-3.5 rounded-full font-body font-500 text-sm tracking-wide transition-all duration-300 hover:bg-moss-700 hover:text-cream active:scale-95;
  }

  .section-label {
    @apply text-xs font-body font-600 uppercase tracking-[0.2em] text-moss-500;
  }

  .section-title {
    @apply font-display text-3xl md:text-4xl lg:text-5xl text-moss-900 leading-tight;
  }

  .section-body {
    @apply font-body text-moss-600 text-base md:text-lg leading-relaxed;
  }

  .card {
    @apply bg-white rounded-2xl overflow-hidden border border-moss-100 transition-all duration-500 hover:shadow-xl hover:shadow-moss-900/8 hover:-translate-y-1;
  }

  .noise-overlay {
    position: relative;
  }

  .noise-overlay::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    border-radius: inherit;
  }
}

@layer utilities {
  .font-500 {
    font-weight: 500;
  }
  .font-600 {
    font-weight: 600;
  }

  .text-balance {
    text-wrap: balance;
  }
}

/* Animated underline for nav links */
.nav-link {
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background-color: currentColor;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

/* Organic blob shapes */
.blob-1 {
  border-radius: 67% 33% 47% 53% / 37% 20% 80% 63%;
}

.blob-2 {
  border-radius: 33% 67% 70% 30% / 30% 30% 70% 70%;
}

/* Marquee animation */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-marquee {
  animation: marquee 20s linear infinite;
}

/* WhatsApp float button pulse */
@keyframes wa-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
}

.wa-pulse {
  animation: wa-pulse 2.5s ease-in-out infinite;
}
