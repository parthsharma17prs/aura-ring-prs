"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// SVG Icon Component — no external font dependency
function Icon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const icons: Record<string, React.ReactNode> = {
    shopping_bag: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z"/>
      </svg>
    ),
    menu: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    ),
    arrow_forward: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
      </svg>
    ),
    psychology: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M13 8.57c-.79 0-1.43.64-1.43 1.43s.64 1.43 1.43 1.43 1.43-.64 1.43-1.43-.64-1.43-1.43-1.43z"/>
        <path d="M13 3C9.25 3 6.2 5.94 6.02 9.64L4.1 12.2c-.25.33-.01.8.4.8H6v3c0 1.1.9 2 2 2h1v3h7v-4.68c2.36-1.12 4-3.53 4-6.32 0-3.87-3.13-7-7-7zm3 7c0 .13-.01.26-.02.39l1.16.86c.11.08.14.22.07.33l-1.1 1.9c-.07.12-.21.16-.32.12l-1.37-.55c-.2.15-.42.29-.65.39l-.21 1.46c-.02.13-.12.22-.25.22h-2.19c-.13 0-.24-.09-.25-.22l-.21-1.46c-.24-.1-.45-.24-.65-.39l-1.37.55c-.12.05-.25 0-.32-.12l-1.1-1.9c-.07-.12-.03-.25.07-.33l1.16-.86c-.01-.13-.02-.26-.02-.39s.01-.26.02-.39l-1.16-.86c-.11-.08-.14-.22-.07-.33l1.1-1.9c.07-.12.21-.16.32-.12l1.37.55c.2-.15.42-.29.65-.39l.21-1.46c.02-.13.12-.22.25-.22h2.19c.13 0 .24.09.25.22l.21 1.46c.24.1.45.24.65.39l1.37-.55c.12-.05.25 0 .32.12l1.1 1.9c.07.12.03.25-.07.33l-1.16.86c.01.13.02.26.02.39z"/>
      </svg>
    ),
    hub: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c1.93 0 3.68.69 5.05 1.83L12 8.59 6.95 5.83C8.32 4.69 10.07 4 12 4zm-6 8c0-1.06.28-2.06.76-2.93L12 11.83l5.24-2.76c.48.87.76 1.87.76 2.93 0 3.31-2.69 6-6 6s-6-2.69-6-6zm3 0c0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3-3 1.34-3 3z"/>
      </svg>
    ),
    diamond: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M19 3H5L2 9l10 12L22 9l-3-6zM9.62 8l1.5-3h1.76l1.5 3H9.62zM11 10v6.68L5.44 10H11zm2 0h5.56L13 16.68V10zm6.26-2h-2.65l-1.5-3h2.65l1.5 3zM6.24 5h2.65l-1.5 3H4.74l1.5-3z"/>
      </svg>
    ),
    language: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
      </svg>
    ),
    public: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[1em] h-[1em]">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
  };

  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      {icons[name] || name}
    </span>
  );
}

// Custom hook for scroll reveal
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

// Navigation Component with Glassmorphism
function TopNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        scrolled ? "glass-nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-8 lg:px-12 py-5 max-w-[1440px] mx-auto">
        {/* Logo */}
        <div className="text-xl md:text-2xl font-headline font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-[#a1cde3] to-[#ddb8ff]">
          AURA
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-10 lg:gap-12 font-headline tracking-[0.15em] uppercase text-[11px] lg:text-xs">
          <a
            href="#"
            className="text-[#e2e2e2] relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-px after:bg-gradient-to-r after:from-[#a1cde3] after:to-[#ddb8ff] hover:text-white transition-colors duration-300"
          >
            Shop
          </a>
          <a
            href="#"
            className="text-[#888] hover:text-[#e2e2e2] transition-colors duration-300"
          >
            Technology
          </a>
          <a
            href="#"
            className="text-[#888] hover:text-[#e2e2e2] transition-colors duration-300"
          >
            Identity
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="text-[#a1cde3] hover:bg-white/5 p-2 rounded-full transition-all duration-500 active:scale-95">
            <Icon name="shopping_bag" className="text-xl md:text-2xl" />
          </button>
          <button className="md:hidden text-[#a1cde3]">
            <Icon name="menu" className="text-2xl" />
          </button>
        </div>
      </div>
    </nav>
  );
}

// Hero Section with Slide-in Animation
function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-black overflow-hidden pt-16">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-black" />

      {/* Ambient glow behind ring */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-[#a1cde3]/5 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Text Content - Slide in from left */}
          <div className={`lg:col-span-5 space-y-6 md:space-y-8 order-2 lg:order-1 lg:pr-8 transition-all duration-1000 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08]">
              <span className="text-white">Aura Ring.</span>
              <br />
              <span className="aura-gradient-text">掌控，从未如此纯粹。</span>
            </h1>

            <p className={`text-[#888] text-base md:text-lg lg:text-xl font-light tracking-wide max-w-lg leading-relaxed transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Designed for the digital elite. A seamless fusion of aerospace
              titanium and biometric intelligence.
            </p>

            <div className={`flex flex-wrap items-center gap-5 pt-2 transition-all duration-1000 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <button className="px-7 md:px-9 py-3.5 bg-gradient-to-r from-[#a1cde3] to-[#ddb8ff] text-black font-semibold rounded-lg btn-breathing text-sm">
                Learn More
              </button>
              <button className="flex items-center gap-2 text-[#a1cde3] font-medium text-sm group">
                <span>The Craftsmanship</span>
                <Icon
                  name="arrow_forward"
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </button>
            </div>
          </div>

          {/* Hero Image - Ring - Slide in from right with streaming light */}
          <div className={`lg:col-span-7 relative order-1 lg:order-2 flex justify-center lg:justify-end transition-all duration-1200 delay-300 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}>
            <div className="relative w-full max-w-[520px] lg:max-w-[600px] xl:max-w-[680px] aspect-square flex items-center justify-center">
              {/* Soft ambient glow behind ring */}
              <div className="absolute inset-[-20px] rounded-full z-0 aura-glow aura-glow-pulse" />
              <div className="absolute inset-[5%] bg-gradient-to-br from-[#a1cde3]/10 via-[#ddb8ff]/8 to-transparent blur-[80px] rounded-full z-0" />

              {/* Slow rotating ambient light */}
              <div className="absolute inset-[-5%] rounded-full z-0 opacity-60" style={{
                background: 'conic-gradient(from 0deg, transparent, rgba(161,205,227,0.08), transparent, rgba(221,184,255,0.06), transparent)',
                animation: 'spin 20s linear infinite',
              }} />

              {/* Ring Image */}
              <div className="relative w-full h-full flex items-center justify-center z-10">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtf6CtOBrwudzdKnCZmHrj4LEOfwIVAFOKTehc2ytMIkOyPKxryddNl2lJKb5mkKMGlRiDCz0jck6n7hb_CUc_haKiK78fh99wrz3ci4gADNSD4ytYce_8nG9FToD5xziewotdseVb7GreTXbuXzfBZkrteB0ZoR0pboAg3WbSmnlOt-Gel1a-XoEwf1PCUUm9VPxSqaJh5c6lbE8WO2DQQJJxuOVq-HNbRVkFHknkA5sfPFBNYvsafOo4lcpv-e8RiuSIMEK35VQ"
                  alt="Aura Ring Titanium"
                  width={680}
                  height={680}
                  className="w-full h-full object-contain relative"
                  style={{
                    filter: 'contrast(1.08) brightness(1.05) saturate(0.95)',
                    maskImage: 'radial-gradient(circle at center, black 35%, transparent 58%)',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 58%)',
                  }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Feature Card with Glassmorphism and Image
function FeatureCard({
  icon,
  title,
  description,
  imageUrl,
  gradient,
  delay,
  isVisible,
}: {
  icon: string;
  title: string;
  description: string;
  imageUrl: string;
  gradient: "primary" | "secondary" | "tertiary";
  delay: number;
  isVisible: boolean;
}) {
  const iconColors = {
    primary: "text-[#a1cde3]",
    secondary: "text-[#ddb8ff]",
    tertiary: "text-[#e2e2e2]",
  };

  const gradientColors = {
    primary: "from-[#a1cde3]/20 to-[#ddb8ff]/10",
    secondary: "from-[#ddb8ff]/20 to-[#a1cde3]/10",
    tertiary: "from-white/10 to-white/5",
  };

  return (
    <div
      className={`group relative glass-card rounded-2xl overflow-hidden min-h-[420px] md:min-h-[480px] flex flex-col transition-all duration-700 hover:bg-white/[0.06] ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image Section */}
      <div className="relative h-[200px] md:h-[240px] overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay on image */}
        <div className={`absolute inset-0 bg-gradient-to-t ${gradientColors[gradient]} opacity-60`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        {/* Icon floating on image */}
        <div className="absolute bottom-4 left-6">
          <div className={`w-12 h-12 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
            <Icon name={icon} className={`text-2xl ${iconColors[gradient]}`} />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative z-10 flex-1 p-6 pt-4">
        <h3 className="text-lg md:text-xl font-headline font-semibold mb-3 text-white">
          {title}
        </h3>
        <p className="text-[#888] font-light leading-relaxed text-sm md:text-[15px]">
          {description}
        </p>
      </div>

      {/* Bottom line indicator */}
      <div className="relative z-10 mt-auto p-6 pt-0">
        <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${
              gradient === "primary"
                ? "from-[#a1cde3] to-[#ddb8ff]"
                : gradient === "secondary"
                ? "from-[#ddb8ff] to-[#a1cde3]"
                : "from-white/50 to-white"
            } w-0 group-hover:w-full transition-all duration-700 ease-out`}
          />
        </div>
      </div>

      {/* Hover glow effect */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100 ${
        gradient === "primary" ? "bg-[#a1cde3]/20" : gradient === "secondary" ? "bg-[#ddb8ff]/20" : "bg-white/10"
      }`} />
    </div>
  );
}

// Feature Gallery Section with Scroll Reveal
function FeatureGallery() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 md:py-32 bg-black">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className={`mb-14 md:mb-20 flex flex-col items-start max-w-2xl transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#a1cde3] font-headline tracking-[0.2em] uppercase text-[11px] mb-4">
            Core Intelligence
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold text-white">
            The Anatomy of Aura
          </h2>
        </div>

        {/* Feature Cards Grid with staggered reveal */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          <FeatureCard
            icon="psychology"
            title="AI Emotion Tracking"
            description="Advanced neural sensors detect subtle physiological changes to map your emotional landscape in real-time."
            imageUrl="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80"
            gradient="primary"
            delay={0}
            isVisible={isVisible}
          />
          <FeatureCard
            icon="hub"
            title="Universal Connectivity"
            description="Control your environment with a gesture. Integrated NFC and Bluetooth 6.0 for seamless digital interaction."
            imageUrl="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
            gradient="secondary"
            delay={150}
            isVisible={isVisible}
          />
          <FeatureCard
            icon="diamond"
            title="Titanium Material"
            description="Medical-grade Grade 5 titanium. Scratch-resistant, hypoallergenic, and lighter than a feather."
            imageUrl="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
            gradient="tertiary"
            delay={300}
            isVisible={isVisible}
          />
        </div>
      </div>
    </section>
  );
}

// Dynamic Shot Section
function DynamicShot() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="relative h-[70vh] md:h-[80vh] min-h-[500px] md:min-h-[600px] w-full flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4VUoQIL-l_-mNqcDmR18g1GD6Lu0J5zxk3r5ckbSooUbHMuwjbb2QV3pMG9gMsSnzrfot2MkyOWKxYC_EUPo9lr_2r-U-JXrRMFvoCQPkpS5-U9quFPwaXRNhXFJXGYR4nyEkGXB4u5h6tb5S4Xv3y8p-LTtQcNRxTr01sty6IvqmY8TRtz8Sax7YIQob8e6Lo6TNjVysVv_HNkxQ-vD3U11mP-rgmfDnW2QR1UiuxXpsosvebDI2FBvg1PVcY9ZrfuZS1_s-c8w"
          alt="Future Lifestyle"
          fill
          className="object-cover grayscale brightness-[0.4] contrast-125 cinematic-zoom"
          sizes="100vw"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className={`max-w-xl md:max-w-2xl space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="space-y-3">
            <span className="text-[#a1cde3] font-headline tracking-[0.2em] uppercase text-[11px]">
              Limitless Extension
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold leading-[1.1] text-white">
              Live the <br />
              <span className="aura-gradient-text">Future</span> Today
            </h2>
          </div>

          <p className="text-[#888] text-base md:text-lg leading-relaxed max-w-md font-light">
            Aura isn&apos;t just a wearable. It&apos;s an extension of your intent. A
            bridge between your biological self and the digital infrastructure
            that surrounds you.
          </p>

          <div className="flex flex-col gap-5 pt-2">
            {/* Decorative line with text */}
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-gradient-to-r from-[#a1cde3] to-transparent" />
              <span className="font-headline tracking-[0.15em] text-[10px] uppercase text-[#a1cde3]">
                Obsidian Edition Available Now
              </span>
            </div>

            <button className="w-fit px-6 py-2.5 glass-card rounded-full text-xs font-headline tracking-[0.15em] uppercase text-white hover:bg-white/10 transition-all duration-300 btn-breathing">
              Discover Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="w-full py-16 md:py-20 bg-black border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-10 md:gap-12 w-full">
        {/* Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="text-xl md:text-2xl font-headline font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-[#a1cde3] to-[#ddb8ff]">
            AURA
          </div>
          <div className="font-body text-[10px] tracking-[0.15em] uppercase text-[#444]">
            © 2024 AURA. ALL RIGHTS RESERVED.
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-10 font-body text-[10px] tracking-[0.15em] uppercase">
          <a href="#" className="text-[#666] hover:text-white transition-colors duration-300">
            Privacy
          </a>
          <a href="#" className="text-[#666] hover:text-white transition-colors duration-300">
            Terms
          </a>
          <a href="#" className="text-[#666] hover:text-white transition-colors duration-300">
            Support
          </a>
          <a href="#" className="text-[#666] hover:text-white transition-colors duration-300">
            Sustainability
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 md:gap-8">
          <a href="#" className="text-[#666] hover:text-[#a1cde3] transition-all duration-300">
            <Icon name="language" className="text-xl" />
          </a>
          <a href="#" className="text-[#666] hover:text-[#a1cde3] transition-all duration-300">
            <Icon name="public" className="text-xl" />
          </a>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="flex-1 bg-black">
      <TopNav />
      <HeroSection />
      <FeatureGallery />
      <DynamicShot />
      <Footer />
    </main>
  );
}
