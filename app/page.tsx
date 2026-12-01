"use client";

import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { useState, useEffect, useRef, useMemo } from "react";
import emailjs from "@emailjs/browser";

// ========== FONT ==========
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const SERIF = "font-[family-name:var(--font-serif)]";

// ========== ARTWORK CATEGORIES ==========
const categories = [
  "All",
  "Pencil",
  "Colored pencil",
  "Black stone",
  "Sanguine/Sepia",
  "Pen",
  "Marker",
  "Watercolor",
  "Acrylic",
  "Digital",
];

// ========== ARTWORKS DATABASE ==========
const artworks = [
  { id: 1, title: "Serge Gainsbourg-1", technique: "Black stone", image: "/images/oeuvres/oeuvre-1.jpg", dimensions: "20x20cm", year: "2025", orientation: "square" },
  { id: 2, title: "Serge Gainsbourg-2", technique: "Black stone", image: "/images/oeuvres/oeuvre-9.jpg", dimensions: "24x32cm", year: "2019", orientation: "landscape" },
  { id: 3, title: "Jane Birkin", technique: "Acrylic", image: "/images/oeuvres/oeuvre-21.jpg", dimensions: "14x21cm", year: "2024", orientation: "portrait" },
  { id: 4, title: "Manga New Year", technique: "Watercolor", image: "/images/oeuvres/oeuvre-10.jpg", dimensions: "21x29cm", year: "2025", orientation: "portrait" },
  { id: 5, title: "Lemur-1", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-3.jpg", dimensions: "21x29cm", year: "2023", orientation: "landscape" },
  { id: 6, title: "Lemur-2", technique: "Watercolor", image: "/images/oeuvres/oeuvre-11.jpg", dimensions: "21x29cm", year: "2023", orientation: "landscape" },
  { id: 7, title: "Wild Flowers", technique: "Acrylic", image: "/images/oeuvres/oeuvre-22.jpg", dimensions: "21x29cm", year: "2018", orientation: "portrait" },
  { id: 8, title: "I love you Mom", technique: "Pencil", image: "/images/oeuvres/oeuvre-0.jpg", dimensions: "21x29cm", year: "2019", orientation: "portrait" },
  { id: 9, title: "Hillary Clinton", technique: "Marker", image: "/images/oeuvres/oeuvre-20.jpg", dimensions: "14x21cm", year: "2025", orientation: "portrait" },
  { id: 10, title: "Home Alone-Kate McCallister-1", technique: "Digital", image: "/images/oeuvres/oeuvre-18.jpg", dimensions: "Undefined", year: "2025", orientation: "landscape" },
  { id: 11, title: "Home Alone-Kate McCallister-2", technique: "Pen", image: "/images/oeuvres/oeuvre-8.jpg", dimensions: "14x21cm", year: "2025", orientation: "portrait" },
  { id: 12, title: "Italian Girl", technique: "Sanguine/Sepia", image: "/images/oeuvres/oeuvre-5.jpg", dimensions: "14x21cm", year: "2025", orientation: "portrait" },
  { id: 13, title: "Lady with Fruits", technique: "Acrylic", image: "/images/oeuvres/oeuvre-24.jpg", dimensions: "40x50cm", year: "2025", orientation: "portrait" },
  { id: 14, title: "Colored pencil brand comparison", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-2.jpg", dimensions: "14x21cm", year: "2024", orientation: "square" },
  { id: 15, title: "Ratatouille, view over Paris", technique: "Acrylic", image: "/images/oeuvres/oeuvre-26.jpg", dimensions: "30x60cm", year: "2025", orientation: "landscape" },
  { id: 16, title: "Harivan'ny mpandeha", technique: "Acrylic", image: "/images/oeuvres/oeuvre-25.jpg", dimensions: "30x60cm", year: "2025", orientation: "landscape" },
  { id: 17, title: "Untitled", technique: "Acrylic", image: "/images/oeuvres/oeuvre-23.jpg", dimensions: "21x29cm", year: "2020", orientation: "portrait" },
  { id: 18, title: "Betsileo", technique: "Marker", image: "/images/oeuvres/oeuvre-19.jpg", dimensions: "14x21cm", year: "2025", orientation: "portrait" },
  { id: 19, title: "Jack and Sally", technique: "Digital", image: "/images/oeuvres/oeuvre-17.jpg", dimensions: "Undefined", year: "2025", orientation: "square" },
  { id: 20, title: "Alice in Wonderland", technique: "Watercolor", image: "/images/oeuvres/oeuvre-15.jpg", dimensions: "14x21cm", year: "2024", orientation: "portrait" },
  { id: 21, title: "Malagasy", technique: "Watercolor", image: "/images/oeuvres/oeuvre-13.jpg", dimensions: "14x21cm", year: "2017", orientation: "landscape" },
  { id: 22, title: "I don't know", technique: "Watercolor", image: "/images/oeuvres/oeuvre-12.jpg", dimensions: "14x21cm", year: "2024", orientation: "square" },
  { id: 23, title: "Bubbles", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-6.jpg", dimensions: "14x21cm", year: "2020", orientation: "portrait" },
  { id: 24, title: "Chameleon", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-7.jpg", dimensions: "14x21cm", year: "2025", orientation: "landscape" },
  { id: 25, title: "Manchild", technique: "Digital", image: "/images/oeuvres/oeuvre-16.jpg", dimensions: "Undefined", year: "2025", orientation: "square" },
  { id: 26, title: "Little Jade", technique: "Watercolor", image: "/images/oeuvres/oeuvre-14.jpg", dimensions: "21x29cm", year: "2021", orientation: "landscape" },
  { id: 27, title: "Chinese Tea Time Party", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-4.jpg", dimensions: "14x21cm", year: "2024", orientation: "landscape" },
  { id: 28, title: "Portrait study in black chalk", technique: "Black stone", image: "/images/oeuvres/oeuvre-27.jpg", dimensions: "A3", year: "2020", orientation: "portrait" },
  { id: 29, title: "Cockfight", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-28.jpg", dimensions: "24x32cm", year: "2026", orientation: "landscape" },
  { id: 30, title: "Autoportrait", technique: "Acrylic", image: "/images/oeuvres/oeuvre-29.jpg", dimensions: "20x20cm", year: "2026", orientation: "square" },
  { id: 31, title: "Mahanoro", technique: "Watercolor", image: "/images/oeuvres/oeuvre-30.jpg", dimensions: "21x29", year: "2026", orientation: "landscape" },
  { id: 32, title: "Strawberry", technique: "Digital", image: "/images/oeuvres/oeuvre-31.jpg", dimensions: "Undefined", year: "2026", orientation: "portrait" },
  { id: 33, title: "Pinocchio", technique: "Acrylic", image: "/images/oeuvres/oeuvre-32.jpg", dimensions: "60x60cm", year: "2026", orientation: "square" },
  { id: 34, title: "Little hand with piano", technique: "Watercolor", image: "/images/oeuvres/oeuvre-33.jpg", dimensions: "7x14cm", year: "2017", orientation: "landscape" },
  { id: 35, title: "Wild Spirit in Motion", technique: "Acrylic", image: "/images/oeuvres/oeuvre-34.jpg", dimensions: "30x60cm", year: "2026", orientation: "landscape" },
  { id: 36, title: "Horses", technique: "Acrylic", image: "/images/oeuvres/oeuvre-35.jpg", dimensions: "24x32cm", year: "2026", orientation: "landscape" },
  { id: 37, title: "Clown", technique: "Colored pencil", image: "/images/oeuvres/oeuvre-36.jpg", dimensions: "20x20cm", year: "2025", orientation: "square" },
];

// Dimensions de réservation (évite que la page saute pendant le chargement)
const getDims = (orientation: string) => {
  if (orientation === "landscape") return { w: 1280, h: 960 };
  if (orientation === "square") return { w: 1000, h: 1000 };
  return { w: 960, h: 1280 };
};

// ========== YEARS (calculées depuis les œuvres) ==========
const allYears = Array.from(new Set(artworks.map((a) => Number(a.year)))).sort(
  (a, b) => a - b
);
const MIN_YEAR = allYears[0];
const MAX_YEAR = allYears[allYears.length - 1];

type SortMode = "default" | "newest" | "oldest";

// ========== EXHIBITIONS ==========
const exhibitions = [
  { year: "2022", title: "Iray volan'ny Sary Hosodoko Edition", place: "Sokela Hanigna, Fianarantsoa" },
  { year: "2022", title: "Formes et Couleur sans Limites Edition", place: "Alliance Française, Fianarantsoa" },
  { year: "2025", title: "Endrika sy Loko tsy Manam-petra Edition", place: "Alliance Française, Fianarantsoa" },
  { year: "2026", title: "KAFE ROVA", place: "Fianarantsoa" },
  { year: "2026", title: "Formes et Couleur sans Limites Edition", place: "Alliance Française, Fianarantsoa" },
];

// ========== ANIMATION VARIANTS ==========
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const letterAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.03, duration: 0.4 },
  }),
};

// ========== ANIMATED COUNTER ==========
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{n}</span>;
}

// ========== SELECT STYLE ==========
const selectClass =
  "bg-white border border-[#C47A4D]/20 rounded-full px-3 py-1.5 text-xs text-[#555555] outline-none focus:border-[#C47A4D] transition-colors cursor-pointer";

// ========== MAIN COMPONENT ==========
export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [yearFrom, setYearFrom] = useState(MIN_YEAR);
  const [yearTo, setYearTo] = useState(MAX_YEAR);
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [failed, setFailed] = useState<number[]>([]);
  const markFailed = (id: number) =>
    setFailed((f) => (f.includes(id) ? f : [...f, id]));
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  // Parallax / progress
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.4]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.97]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    emailjs.init({ publicKey: "A9Y0CJG-BEYUA3DEL" });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ----- Filtering (technique + dates + tri) -----
  const filteredArtworks = useMemo(() => {
    const list = artworks.filter((a) => {
      const y = Number(a.year);
      const okTechnique = selectedCategory === "All" || a.technique === selectedCategory;
      return okTechnique && y >= yearFrom && y <= yearTo;
    });
    if (sortMode === "newest") return [...list].sort((a, b) => Number(b.year) - Number(a.year));
    if (sortMode === "oldest") return [...list].sort((a, b) => Number(a.year) - Number(b.year));
    return list;
  }, [selectedCategory, yearFrom, yearTo, sortMode]);

  const dateFilterActive = yearFrom !== MIN_YEAR || yearTo !== MAX_YEAR;
  const anyFilterActive =
    dateFilterActive || selectedCategory !== "All" || sortMode !== "default";

  const resetFilters = () => {
    setSelectedCategory("All");
    setYearFrom(MIN_YEAR);
    setYearTo(MAX_YEAR);
    setSortMode("default");
  };

  const handleYearFrom = (value: number) => {
    setYearFrom(value);
    if (value > yearTo) setYearTo(value);
  };
  const handleYearTo = (value: number) => {
    setYearTo(value);
    if (value < yearFrom) setYearFrom(value);
  };

  // ----- Lightbox -----
  const current = lightbox !== null ? filteredArtworks[lightbox] : null;
  const total = filteredArtworks.length;

  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i === null ? i : (i - 1 + total) % total));
  const next = () => setLightbox((i) => (i === null ? i : (i + 1) % total));

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox, total]);

  // ----- Email -----
  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(false);
    setFormError(false);

    emailjs
      .sendForm("service_u583m19", "template_69nnm59", formRef.current!, {
        publicKey: "A9Y0CJG-BEYUA3DEL",
      })
      .then(
        (result) => {
          console.log("Email envoyé avec succès:", result.text);
          setFormSubmitted(true);
          setFormError(false);
          formRef.current?.reset();
          setTimeout(() => setFormSubmitted(false), 5000);
        },
        (error) => {
          console.log("Erreur EmailJS:", error.text);
          setFormError(true);
          setTimeout(() => setFormError(false), 5000);
        }
      );
  };

  const titleLetters = "Enrica Lai".split("");

  const stats = [
    { value: artworks.length, label: "Artworks" },
    { value: categories.length - 1, label: "Techniques" },
    { value: exhibitions.length, label: "Exhibitions" },
    { value: MAX_YEAR - MIN_YEAR + 1, label: "Years of work" },
  ];

  return (
    <main className={`${serif.variable} bg-[#FDF9F5] overflow-x-hidden`}>
      {/* ========== PROGRESS BAR ========== */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#C47A4D] origin-left z-[60]"
      />

      {/* ========== NAV ========== */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        className={`fixed top-0 left-0 right-0 z-50 py-5 px-6 md:px-12 transition-all duration-500 ${
          scrolled ? "bg-[#FDF9F5]/80 backdrop-blur-xl shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className={`${SERIF} text-xl tracking-wide text-[#2B2B2B]`}>Enrica Lai</span>
          <div className="flex gap-8 text-[12px] tracking-[0.15em] uppercase">
            {["About", "Work", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#555555] hover:text-[#C47A4D] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* ========== HERO ========== */}
      <motion.section
        id="home"
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="min-h-screen flex items-center px-6 md:px-12 pt-28 pb-16 relative overflow-hidden"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 -right-20 w-96 h-96 bg-[#C47A4D]/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -left-20 w-96 h-96 bg-[#8B9E8B]/5 rounded-full blur-3xl"
        />

        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={fadeInLeft}>
              <div className="inline-block px-3 py-1 bg-[#C47A4D]/10 rounded-full mb-6">
                <span className="text-[#C47A4D] text-xs tracking-wider">Visual Artist</span>
              </div>

              <h1 className={`${SERIF} text-6xl md:text-7xl lg:text-8xl font-light text-[#2B2B2B] leading-[0.95]`}>
                {titleLetters.map((letter, index) => (
                  <motion.span
                    key={index}
                    custom={index}
                    variants={letterAnimation}
                    initial="hidden"
                    animate="visible"
                    className="inline-block"
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </h1>

              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="mt-8 max-w-md border-l-2 border-[#C47A4D]/40 pl-5"
              >
                <p className={`${SERIF} italic text-xl md:text-2xl text-[#444444] leading-snug whitespace-pre-line`}>
                  {"“And now here is my secret, a very simple secret:\nIt is only with the heart that one can see rightly;\nwhat is essential is invisible to the eye.”"}
                </p>
                <footer className="mt-3 text-xs tracking-wider text-[#8B9E8B]">
                  The Little Prince
                </footer>
              </motion.blockquote>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="flex gap-4 mt-8"
              >
                <motion.a
                  href="#work"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 bg-[#C47A4D] text-white rounded-full text-sm tracking-wider hover:bg-[#B56A3D] transition-colors duration-300 shadow-md"
                >
                  View Gallery
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 border border-[#C47A4D]/30 text-[#C47A4D] rounded-full text-sm tracking-wider hover:bg-[#C47A4D]/5 transition-colors duration-300"
                >
                  Contact
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-3 rounded-full bg-gradient-to-r from-[#C47A4D]/30 to-[#8B9E8B]/30 blur-2xl"
                />
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-xl ring-4 ring-[#C47A4D]/20">
                  <Image
                    src="/images/portrait/portrait.jpg"
                    alt="Enrica Lai"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                    priority
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          aria-label="Scroll to About"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 1.5 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#C47A4D]"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>
      </motion.section>

      {/* ========== ABOUT ========== */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="px-6 md:px-12 py-20 relative overflow-hidden"
      >
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-10 w-64 h-64 bg-[#C47A4D]/5 rounded-full blur-3xl"
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-[#C47A4D]/10 rounded-full mb-4">
              <span className="text-[#C47A4D] text-xs tracking-wider">Journey</span>
            </div>
            <h2 className={`${SERIF} text-4xl md:text-5xl font-light text-[#2B2B2B]`}>About</h2>
          </div>

          {/* Key figures */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className={`${SERIF} text-5xl md:text-6xl font-light text-[#C47A4D]`}>
                  <Counter value={s.value} />
                </div>
                <p className="text-[#555555] text-xs tracking-wider mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
              className="space-y-6"
            >
              <div className="space-y-5 text-[#555555] leading-relaxed font-light">
                <p className={`${SERIF} text-2xl text-[#C47A4D] italic`}>
                  “Creativity takes courage” — Henri Matisse
                </p>
                <p>
                  Hey, I&apos;m HANITRINIAINA Lai Troy San Lyzee Enrica. I&apos;m 21, living in
                  Fianarantsoa, and I&apos;m of Chinese-Malagasy descent. Student-wise, I&apos;m into
                  computer science at ENI, but art has been my thing since I was a kid.
                </p>
                <p>
                  Fun fact: back then, my coloring books didn&apos;t actually have any coloring in
                  them. Instead of coloring inside the lines, I&apos;d just grab scrap pieces of
                  paper, copy the models, and stuff them inside. At first, I was purely into
                  black and white drawing. But then, photographer Pierrot Men saw my sketches
                  and told me to never stop creating. So I kept going and started experimenting
                  with everything: colored pencils, Pierre Noire, sanguine, sepia...
                </p>
                <p>
                  The real turning point was meeting painter Eliradonirina Razafintsalama. He
                  took me under his wing and introduced me to painting. That was it for me—I
                  just wanted to paint, whether with acrylics or watercolors. Right now, I&apos;m
                  still evolving. I&apos;m just starting to dip my toes into digital art, and even
                  though I&apos;m still learning, I&apos;m honestly super proud of how far I&apos;ve come.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              className="space-y-8"
            >
              <div>
                <h3 className={`${SERIF} text-2xl text-[#C47A4D] mb-3`}>About Me</h3>
                <p className="text-[#555555] text-sm leading-relaxed">
                  I&apos;m a self-taught visual artist who finds joy in every stroke, whether on
                  paper or digital. My work reflects my mixed heritage and my love for detail,
                  texture, and emotion. I constantly seek to learn and evolve, embracing both
                  traditional and new media.
                </p>
              </div>

              <div>
                <h3 className={`${SERIF} text-2xl text-[#C47A4D] mb-4`}>Techniques</h3>
                <div className="flex flex-wrap gap-2">
                  {["Drawing", "Acrylic painting", "Watercolor", "Digital art", "Illustration", "UI Design"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-[#C47A4D]/10 rounded-full text-[#555555] text-xs tracking-wide cursor-default hover:bg-[#C47A4D] hover:text-white transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Exhibitions timeline */}
              <div>
                <h3 className={`${SERIF} text-2xl text-[#C47A4D] mb-4`}>Exhibitions</h3>
                <ol className="relative border-l border-[#C47A4D]/30 ml-1.5 space-y-5">
                  {exhibitions.map((ex, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="pl-5 relative"
                    >
                      <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#C47A4D] ring-4 ring-[#FDF9F5]" />
                      <p className="text-[#C47A4D] text-xs tracking-wider">{ex.year}</p>
                      <p className="text-[#2B2B2B] text-sm">{ex.title}</p>
                      <p className="text-[#555555]/70 text-xs">{ex.place}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className={`${SERIF} text-2xl text-[#C47A4D] mb-3`}>Honors &amp; Awards</h3>
                <div className="flex items-start gap-2 text-[#555555] text-sm">
                  <span className="text-[#C47A4D]">✦</span>
                  <span>2025 — Knight of the Order of Arts, Letters and Culture, Fianarantsoa, Madagascar</span>
                </div>
              </div>

              <div className="border-l-2 border-[#C47A4D]/30 pl-5 py-2">
                <p className="text-[#8B9E8B] text-xs tracking-wider uppercase">
                  “Art is the most beautiful of illusions”
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ========== GALLERY ========== */}
      <section id="work" className="px-6 md:px-12 py-20 bg-[#F5F0EA]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="inline-block px-3 py-1 bg-[#C47A4D]/10 rounded-full mb-4">
              <span className="text-[#C47A4D] text-xs tracking-wider">Portfolio</span>
            </div>
            <h2 className={`${SERIF} text-4xl md:text-5xl font-light text-[#2B2B2B]`}>
              Selected Works
            </h2>
            <p className="text-[#555555] text-sm mt-2 max-w-md">
              Explore by technique and by date
            </p>
          </motion.div>

          {/* Technique filter */}
          <div className="flex flex-wrap gap-2 mb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-xs rounded-full transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-[#C47A4D] text-white shadow-md"
                    : "text-[#555555] hover:text-[#C47A4D]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Date filter + sort */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-10 pb-4 border-b border-[#C47A4D]/10">
            <div className="flex items-center gap-2">
              <label htmlFor="year-from" className="text-xs text-[#555555]">From</label>
              <select
                id="year-from"
                value={yearFrom}
                onChange={(e) => handleYearFrom(Number(e.target.value))}
                className={selectClass}
              >
                {allYears.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="year-to" className="text-xs text-[#555555]">to</label>
              <select
                id="year-to"
                value={yearTo}
                onChange={(e) => handleYearTo(Number(e.target.value))}
                className={selectClass}
              >
                {allYears.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-xs text-[#555555]">Sort</label>
              <select
                id="sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className={selectClass}
              >
                <option value="default">Default</option>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>

            {anyFilterActive && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#C47A4D] underline underline-offset-4 hover:text-[#B56A3D]"
              >
                Reset filters
              </button>
            )}

            <p className="text-xs text-[#555555]/70 sm:ml-auto" aria-live="polite">
              {filteredArtworks.length} {filteredArtworks.length === 1 ? "artwork" : "artworks"}
              {dateFilterActive && ` · ${yearFrom === yearTo ? yearFrom : `${yearFrom}–${yearTo}`}`}
            </p>
          </div>

          {/* Masonry grid */}
          <div
            key={`${selectedCategory}-${yearFrom}-${yearTo}-${sortMode}`}
            className="columns-1 md:columns-2 lg:columns-3 gap-6"
          >
            {filteredArtworks.map((artwork, i) => (
              <motion.figure
                key={artwork.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.5), duration: 0.5 }}
                className="mb-8 break-inside-avoid group"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`Open ${artwork.title}`}
                  className="block w-full text-left cursor-zoom-in"
                >
                  <div className="relative overflow-hidden rounded-lg bg-white shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                    {failed.includes(artwork.id) ? (
                      <div className="aspect-[3/4] flex flex-col items-center justify-center gap-1 p-4 text-center text-[#555555]/60 text-xs">
                        <span>Image not found</span>
                        <code className="break-all">{artwork.image}</code>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={artwork.image}
                        alt={`${artwork.title} — ${artwork.technique}, ${artwork.year}`}
                        width={getDims(artwork.orientation).w}
                        height={getDims(artwork.orientation).h}
                        loading="lazy"
                        decoding="async"
                        onError={() => markFailed(artwork.id)}
                        className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <p className="text-white text-xs tracking-wider">
                        {artwork.technique} • {artwork.year}
                      </p>
                    </div>
                  </div>
                </button>
                <figcaption className="mt-3 text-center">
                  <h3 className={`${SERIF} text-lg text-[#2B2B2B] group-hover:text-[#C47A4D] transition-colors`}>
                    {artwork.title}
                  </h3>
                  <p className="text-[#555555]/60 text-xs mt-0.5">{artwork.dimensions}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {filteredArtworks.length === 0 && (
            <div className="text-center py-16 text-[#555555]">
              <p className="mb-3">No artworks match these filters.</p>
              <button
                onClick={resetFilters}
                className="text-sm text-[#C47A4D] underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="px-6 md:px-12 py-20 relative overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-1/4 w-64 h-64 bg-[#C47A4D]/5 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-[#C47A4D]/10 rounded-full mb-4">
              <span className="text-[#C47A4D] text-xs tracking-wider">Collaborate</span>
            </div>
            <h2 className={`${SERIF} text-4xl md:text-5xl font-light text-[#2B2B2B]`}>Contact</h2>
            <p className="text-[#555555] text-sm mt-2">
              A project, an exhibition, a collaboration? Let&apos;s connect.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
              className="space-y-6"
            >
              <div>
                <h3 className={`${SERIF} text-2xl text-[#C47A4D] mb-1`}>Enrica Lai</h3>
                <p className="text-[#555555] text-sm">Visual Artist</p>
              </div>

              <div className="space-y-3">
                <a
                  href="mailto:laitroysanlyzeeenrica@gmail.com"
                  className="flex items-center gap-3 text-[#555555] hover:text-[#C47A4D] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">laitroysanlyzeeenrica@gmail.com</span>
                </a>

                <div className="flex items-center gap-3 text-[#555555]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm">Fianarantsoa / Madagascar</span>
                </div>

                <a
                  href="https://wa.me/261328105313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#555555] hover:text-[#25D366] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="text-sm">+261 32 81 053 13</span>
                </a>
              </div>

              <div>
                <h3 className={`${SERIF} text-lg text-[#2B2B2B] mb-3`}>Social</h3>
                <div className="flex gap-4">
                  {[
                    { name: "Instagram", href: "https://instagram.com/lai_troysan", color: "hover:text-[#e4405f]" },
                    { name: "Facebook", href: "https://facebook.com/EnricasSketchbook", color: "hover:text-[#1877f2]" },
                    { name: "TikTok", href: "https://tiktok.com/@lyzee_enrica_lai", color: "hover:text-black" },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-[#555555] ${social.color} transition-colors text-sm`}
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.form
              ref={formRef}
              onSubmit={sendEmail}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              className="space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="w-full px-4 py-3 bg-white border border-[#C47A4D]/20 focus:border-[#C47A4D] outline-none transition-all rounded-lg"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-white border border-[#C47A4D]/20 focus:border-[#C47A4D] outline-none transition-all rounded-lg"
                required
              />
              <textarea
                name="message"
                placeholder="Your message..."
                rows={4}
                className="w-full px-4 py-3 bg-white border border-[#C47A4D]/20 focus:border-[#C47A4D] outline-none transition-all rounded-lg resize-none"
                required
              />

              {formSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-green-100 text-green-700 rounded-lg text-sm text-center"
                >
                  ✓ Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {formError && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center"
                >
                  ✗ Something went wrong. Please try again or email me directly.
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 bg-[#C47A4D] text-white rounded-lg text-sm tracking-wider hover:bg-[#B56A3D] transition-colors duration-300 shadow-md"
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </div>
      </motion.section>

      {/* ========== FOOTER ========== */}
      <footer className="px-6 md:px-12 py-6 text-center border-t border-[#C47A4D]/10">
        <p className="text-[#555555] text-xs">
          Enrica Lai © {new Date().getFullYear()} — All rights reserved
        </p>
      </footer>

      {/* ========== BACK TO TOP ========== */}
      <AnimatePresence>
        {scrolled && (
          <motion.a
            href="#home"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#C47A4D] text-white flex items-center justify-center shadow-lg hover:bg-[#B56A3D] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>

      {/* ========== LIGHTBOX ========== */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-[#1a1512]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {total > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  aria-label="Previous artwork"
                  className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  aria-label="Next artwork"
                  className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center max-w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.image}
                alt={`${current.title} — ${current.technique}, ${current.year}`}
                className="w-auto h-auto max-w-full max-h-[75vh] object-contain rounded-md shadow-2xl"
              />
              <div className="mt-5 text-center">
                <h3 className={`${SERIF} text-2xl text-white`}>{current.title}</h3>
                <p className="text-[#E0B08F] text-xs tracking-wider mt-1">
                  {current.technique} • {current.dimensions} • {current.year}
                </p>
                <p className="text-white/40 text-xs mt-2">
                  {(lightbox ?? 0) + 1} / {total}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}