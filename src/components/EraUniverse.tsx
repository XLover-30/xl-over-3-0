import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  ArrowLeft, ArrowRight, MessageCircle,
  ExternalLink, Menu, X, Sparkles, Check, XCircle,
} from 'lucide-react';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from './SocialIcons';
import { ERAS, assetPath } from '../config/eraData';
import type { Era, SocialLink } from '../config/eraData';
import './EraUniverse.css';

const XL_LINKS = [
  { platform: 'Facebook', label: 'XL Over 3.0', url: 'https://www.facebook.com/share/1JVktxKWAn/' },
  { platform: 'Instagram', label: 'XL Over 3.0', url: 'https://www.instagram.com/xl_over_3.0?hvrq=MmtjdGhvZHlhaGs0' },
  { platform: 'YouTube', label: 'XLover', url: 'https://youtube.com/@xlover-3.0?si=M1bJzZNqRYxPUZmX' },
  { platform: 'WhatsApp', label: 'XL Over 3.0', url: 'https://whatsapp.com/channel/0029Vb9h7JlDp2Q7sGvJG62s' },
] satisfies SocialLink[];

const ZOYA_LINKS = [
  { platform: 'Facebook', label: 'Zoya Noor X', url: 'https://www.facebook.com/share/151dJwEvbAB/' },
  { platform: 'Instagram', label: 'Zoya Noor X', url: 'https://www.instagram.com/zoyanoor_x?lqvp=ZzZrcm5xN2pyZzRv' },
  { platform: 'Instagram', label: 'Zoya Mindset', url: 'https://www.instagram.com/zoya.mindset?bqrl=cXl5MjY4dmtodWVy' },
  { platform: 'Facebook', label: 'Zoya Mindset', url: 'https://www.facebook.com/share/1JiYd1o5q6/' },
  { platform: 'YouTube', label: 'Night Love Line', url: 'https://youtube.com/@nightlovelinemusic?si=eCHGc3_bltgSGBJM' },
  { platform: 'WhatsApp', label: 'Zoya Prompt', url: 'https://whatsapp.com/channel/0029Vb8m66tFnSzIoWF3oy3G' },
] satisfies SocialLink[];

const ROOHANI_LINKS = [
  { platform: 'Facebook', label: 'Roohani Noorani', url: 'https://www.facebook.com/share/1CYqsgpH4M/' },
  { platform: 'Instagram', label: 'Roohani Noorani', url: 'https://www.instagram.com/roohaninoorani?gwpx=MXB6bXJybnB4Yjg4cA==' },
  { platform: 'YouTube', label: 'Roohani Rani', url: 'https://youtube.com/@roohanirani?si=wrlQv7MPH5rkU9LA' },
  { platform: 'WhatsApp', label: 'Roohani Prompt', url: 'https://whatsapp.com/channel/0029Vb9ZD5z4NVifyUSSOH10' },
] satisfies SocialLink[];

const iconFor = (platform: SocialLink['platform']) => {
  if (platform === 'Facebook') return FacebookIcon;
  if (platform === 'Instagram') return InstagramIcon;
  if (platform === 'YouTube') return YoutubeIcon;
  return MessageCircle;
};

function SocialButtons({ links, accent }: { links: SocialLink[]; accent: string }) {
  return (
    <div className="eu-social-grid">
      {links.map((link) => {
        const Icon = iconFor(link.platform);
        return (
          <a
            className="eu-social-link"
            href={link.url}
            key={link.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--link-accent': accent } as React.CSSProperties}
            aria-label={`${link.label} — ${link.platform}`}
          >
            <span className="eu-social-icon"><Icon className="w-[18px] h-[18px]" /></span>
            <span className="eu-social-copy">
              <strong>{link.label}</strong>
              <small>{link.platform}</small>
            </span>
            <ExternalLink className="eu-external" size={15} />
          </a>
        );
      })}
    </div>
  );
}

function ParticlePoints({ color, count }: { color: string; count: number }) {
  const points = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const pointer = useRef(new THREE.Vector2(100, 100));
  const currentPointer = useRef(new THREE.Vector2(100, 100));
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(100, 100) },
    uColor: { value: new THREE.Color(color) },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
  }), []);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3.2 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 12;
      values[i * 3] = Math.cos(theta) * radius;
      values[i * 3 + 1] = y;
      values[i * 3 + 2] = Math.sin(theta) * radius - 3;
    }
    return values;
  }, [count]);

  useEffect(() => {
    uniforms.uColor.value.set(color);
  }, [color, uniforms]);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.set(
        ((event.clientX / window.innerWidth) * 2 - 1) * viewport.width * 0.5,
        -((event.clientY / window.innerHeight) * 2 - 1) * viewport.height * 0.5,
      );
    };
    const leave = () => pointer.current.set(100, 100);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, [viewport.width, viewport.height]);

  useFrame((_, delta) => {
    const material = points.current?.material as THREE.ShaderMaterial | undefined;
    if (!material) return;
    const dt = Math.min(delta, 0.04);
    material.uniforms.uTime.value += dt;
    currentPointer.current.lerp(pointer.current, 0.12);
    material.uniforms.uPointer.value.copy(currentPointer.current);
    if (points.current) points.current.rotation.y += dt * 0.018;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          uniform vec2 uPointer;
          uniform float uPixelRatio;
          varying float vAlpha;
          void main() {
            vec3 p = position;
            float drift = uTime * 0.16;
            p.x += sin(p.y * 0.55 + drift + p.z) * 0.16;
            p.y += cos(p.x * 0.42 + drift) * 0.12;
            vec2 delta = p.xy - uPointer;
            float influence = exp(-dot(delta, delta) * 0.075);
            p.xy += normalize(delta + vec2(0.0001)) * influence * 0.7;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp((1.35 * uPixelRatio * 42.0) / max(1.0, -mv.z), 1.0, 4.0);
            vAlpha = (1.0 - smoothstep(2.0, 24.0, -mv.z)) * 0.78 + 0.12;
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          varying float vAlpha;
          void main() {
            vec2 p = gl_PointCoord - 0.5;
            float d = length(p);
            if (d > 0.5) discard;
            float a = (1.0 - smoothstep(0.06, 0.5, d)) * vAlpha;
            gl_FragColor = vec4(uColor, a);
          }
        `}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ParticleField({ color, reducedMotion }: { color: string; reducedMotion: boolean }) {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(() => window.innerWidth < 768 ? 850 : 1900);
  useEffect(() => {
    const resize = () => setCount(window.innerWidth < 768 ? 850 : window.innerWidth < 1200 ? 1450 : 2300);
    const visibility = () => setVisible(!document.hidden);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    resize();
    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  return (
    <div className="eu-particle-field" aria-hidden="true">
      <Canvas
        frameloop={visible && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0, 0, 12], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      >
        <ParticlePoints color={color} count={count} />
      </Canvas>
    </div>
  );
}

function CharacterImage({ era }: { era: Era }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [era.id]);
  return (
    <div className="eu-character-frame">
      <div className="eu-character-aura" />
      {!failed ? (
        <img
          src={assetPath(era.image)}
          alt={`X LOVER ${era.name} era character, ${era.character}`}
          className="eu-era-image"
          onError={() => setFailed(true)}
          draggable={false}
          fetchPriority="high"
        />
      ) : (
        <div className="eu-image-fallback">
          <Sparkles size={34} />
          <span>{era.name} ERA</span>
          <small>Character artwork will appear here after upload.</small>
        </div>
      )}
    </div>
  );
}

function ProfileSection({
  id, eyebrow, title, accent, image, description, links, tagline,
}: {
  id: string; eyebrow: string; title: string; accent: string; image: string;
  description: string; links: SocialLink[]; tagline?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <section className="eu-profile-section" id={id} style={{ '--section-accent': accent } as React.CSSProperties}>
      <div className="eu-section-heading">
        <span className="eu-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
        {tagline && <span className="eu-tagline">{tagline}</span>}
      </div>
      <div className="eu-profile-card">
        <div className="eu-profile-art">
          {!imageFailed ? (
            <img src={assetPath(image)} alt={title} loading="lazy" onError={() => setImageFailed(true)} />
          ) : (
            <div className="eu-profile-fallback"><Sparkles size={30} /><span>{title}</span></div>
          )}
        </div>
        <div className="eu-profile-links">
          <span className="eu-eyebrow">OFFICIAL CHANNELS</span>
          <SocialButtons links={links} accent={accent} />
        </div>
      </div>
    </section>
  );
}

export const EraUniverse: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pauseUntil = useRef(0);
  const touchStart = useRef<number | null>(null);
  const mouseStart = useRef<number | null>(null);
  const activeEra = ERAS[activeIndex];

  useEffect(() => {
    const updateLayout = () => setVisibleCount(window.innerWidth >= 1200 ? 5 : window.innerWidth >= 700 ? 3 : 1);
    const onScroll = () => setScrolled(window.scrollY > 24);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReducedMotion(media.matches);
    updateLayout();
    onScroll();
    onMotion();
    window.addEventListener('resize', updateLayout, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    media.addEventListener('change', onMotion);
    return () => {
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('scroll', onScroll);
      media.removeEventListener('change', onMotion);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden || Date.now() < pauseUntil.current) return;
      setActiveIndex((current) => (current + 1) % ERAS.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => setAnswer(null), [activeIndex]);

  const selectEra = useCallback((index: number, manual = true) => {
    if (manual) pauseUntil.current = Date.now() + 30000;
    setActiveIndex((index + ERAS.length) % ERAS.length);
  }, []);

  const slide = (direction: number) => selectEra(activeIndex + direction);
  const visibleEras = useMemo(() => {
    if (visibleCount === 5) return ERAS;
    if (visibleCount === 3) {
      return [-1, 0, 1].map((offset) => ERAS[(activeIndex + offset + ERAS.length) % ERAS.length]);
    }
    return [activeEra];
  }, [activeIndex, activeEra, visibleCount]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    setMenuOpen(false);
  };

  const accent = activeEra.color;
  const respond = (value: 'yes' | 'no') => setAnswer(value);

  return (
    <div className="eu-site" style={{ '--era-accent': accent, '--era-glow': `${accent}44` } as React.CSSProperties}>
      <ParticleField color={accent} reducedMotion={reducedMotion} />
      <header className={`eu-header ${scrolled ? 'is-compact' : ''}`}>
        <button className="eu-brand" onClick={() => scrollTo('home')} aria-label="XL OVER 3.0 home">
          <img src={assetPath('logo icon.png')} alt="" />
          <span><strong>XL OVER 3.0</strong><small>ONE IDENTITY · FIVE ERAS</small></span>
        </button>
        <nav className="eu-desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo('home')}>THE ERAS</button>
          <button onClick={() => scrollTo('zoya-noor')}>ZOYA NOOR</button>
          <button onClick={() => scrollTo('roohani-noorani')}>ROOHANI NOORANI</button>
        </nav>
        <button className="eu-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        {menuOpen && (
          <nav className="eu-mobile-nav" aria-label="Mobile navigation">
            <button onClick={() => scrollTo('home')}>THE ERAS</button>
            <button onClick={() => scrollTo('zoya-noor')}>ZOYA NOOR</button>
            <button onClick={() => scrollTo('roohani-noorani')}>ROOHANI NOORANI</button>
          </nav>
        )}
      </header>

      <main>
        <section className="eu-hero" id="home">
          <div className="eu-hero-copy">
            <span className="eu-kicker"><span /> THE EVOLUTION OF ONE IDENTITY</span>
            <h1>XL OVER <em>3.0</em></h1>
            <p>One man. Five eras. A universe that keeps evolving.</p>
          </div>

          <div
            className={`eu-carousel eu-count-${visibleCount}`}
            onMouseDown={(event) => { mouseStart.current = event.clientX; }}
            onMouseUp={(event) => {
              if (mouseStart.current === null) return;
              const delta = event.clientX - mouseStart.current;
              if (Math.abs(delta) > 42) slide(delta < 0 ? 1 : -1);
              mouseStart.current = null;
            }}
            onMouseLeave={() => { mouseStart.current = null; }}
            onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return;
              const delta = event.changedTouches[0].clientX - touchStart.current;
              if (Math.abs(delta) > 42) slide(delta < 0 ? 1 : -1);
              touchStart.current = null;
            }}
          >
            <button className="eu-arrow eu-arrow-left" onClick={() => slide(-1)} aria-label="Previous era"><ArrowLeft /></button>
            <div className="eu-era-track">
              {visibleEras.map((era) => {
                const realIndex = ERAS.findIndex((item) => item.id === era.id);
                const active = realIndex === activeIndex;
                return (
                  <button
                    className={`eu-era-card ${active ? 'is-active' : ''}`}
                    key={era.id}
                    onClick={() => selectEra(realIndex)}
                    style={{ '--card-accent': era.color } as React.CSSProperties}
                    aria-pressed={active}
                  >
                    <span className="eu-era-card-top"><i /> {era.years}</span>
                    <CharacterImage era={era} />
                    <span className="eu-era-card-name">{era.name} <small>ERA</small></span>
                    <span className="eu-era-card-role">{era.character}</span>
                  </button>
                );
              })}
            </div>
            <button className="eu-arrow eu-arrow-right" onClick={() => slide(1)} aria-label="Next era"><ArrowRight /></button>
          </div>

          <div className="eu-carousel-footer">
            <div className="eu-dots" aria-label="Choose an era">
              {ERAS.map((era, index) => (
                <button key={era.id} onClick={() => selectEra(index)} aria-label={`Show ${era.name} era`} aria-current={index === activeIndex ? 'true' : undefined} style={{ '--dot-color': era.color } as React.CSSProperties} />
              ))}
            </div>
            <span>SWIPE · DRAG · OR USE ARROWS</span>
            <span className="eu-autoplay"><i /> AUTO EVOLUTION · 2.5 SEC</span>
          </div>

          <div className="eu-era-story" key={activeEra.id}>
            <span className="eu-eyebrow">{activeEra.years} · {activeEra.name.toUpperCase()} ERA</span>
            <h2 className="eu-era-question">{activeEra.question}</h2>
            <p>{activeEra.description}</p>
            <h2 className="eu-era-character">{activeEra.character}</h2>
            <div className="eu-answer-row">
              <button className={answer === 'yes' ? 'chosen' : ''} onClick={() => respond('yes')}><Check size={17} /> YES</button>
              <button className={answer === 'no' ? 'chosen' : ''} onClick={() => respond('no')}><XCircle size={17} /> NO</button>
            </div>
            {answer && <p className="eu-answer-note" role="status">{answer === 'yes' ? 'Your answer is part of this era. Keep the moment.' : 'Every answer has its own meaning. The journey continues.'}</p>}
          </div>

          <div className="eu-xl-social">
            <div className="eu-section-heading compact">
              <span className="eu-eyebrow">FOLLOW THE UNIVERSE</span>
              <h2>XL OVER 3.0</h2>
            </div>
            <SocialButtons links={XL_LINKS} accent={accent} />
          </div>
        </section>

        <ProfileSection
          id="zoya-noor"
          eyebrow="MIND · PSYCHOLOGY · GROWTH"
          title="ZOYA NOOR"
          accent="#39D98A"
          image="images/eras/zoya-noor.png"
          description="An intelligent voice of psychology, motivation and personal growth. A trusted friend whose perspective helps X LOVER find clarity and maturity."
          links={ZOYA_LINKS}
          tagline="Zoya Noor X · Zoya Mindset · Night Love Line"
        />
        <ProfileSection
          id="roohani-noorani"
          eyebrow="MUSIC · DANCE · EXPRESSION"
          title="ROOHANI NOORANI"
          accent="#FF3C9D"
          image="images/eras/roohani-noorani.png"
          description="A glamorous superstar singer and dancer bringing music, fashion, performance and unforgettable stage energy to every appearance."
          links={ROOHANI_LINKS}
        />
      </main>
      <footer className="eu-footer">
        <span>XL OVER 3.0</span>
        <small>POWERED BY XL OVER 3.0</small>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
};

export default EraUniverse;
