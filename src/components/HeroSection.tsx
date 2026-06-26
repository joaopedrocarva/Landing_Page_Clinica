import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/80" />
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          <p className="font-body text-foreground/50 tracking-[0.4em] uppercase text-xs mb-6">
            Estética Avançada
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-gradient-gold leading-tight">
            Dra. Renata
          </h1>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-gradient-gold mt-2">
            Thainan
          </h1>
          <div className="w-24 h-px bg-primary mx-auto mt-8 mb-8" />
          <p className="font-body text-foreground/70 text-sm md:text-base tracking-widest uppercase max-w-lg mx-auto">
            Desenho as curvas do seu corpo
          </p>
          <p className="font-body text-accent text-xs tracking-[0.3em] uppercase mt-4">
            Harmonização Glútea · Técnica Best Bum
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#bestbum"
            className="inline-block font-body text-sm tracking-[0.3em] uppercase border border-primary/40 text-primary px-10 py-4 hover:bg-primary/10 transition-all duration-500"
          >
            Conheça o Best Bum
          </a>
          <a
            href="https://wa.me/5511918269973"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-body text-sm tracking-[0.3em] uppercase bg-primary/10 border border-primary/30 text-primary px-10 py-4 hover:bg-primary/20 transition-all duration-500"
          >
            Agende sua Consulta
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-16 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
